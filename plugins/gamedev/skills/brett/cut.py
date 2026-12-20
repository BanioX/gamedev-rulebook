#!/usr/bin/env python3
"""Cut a sprite sheet from an image model into clean game frames.

Run with python3 -I (the picture is untrusted data):
  python3 -I cut.py SHEET OUTDIR --size 24x24 [--key green|black|auto] [--count 5]
      [--names a,b,c] [--anchor bottom|center] [--palette FILE] [--outline N]
      [--mirror a:b,c:d] [--fit 1.0]

Steps: remove the flat background (pure green or black), split the figures by the empty
columns and rows between them, scale all figures of one sheet by the same factor so they
keep their size relation, snap every pixel to the game palette, add a dark outline.

Output in OUTDIR: one PNG per frame (<name>.png), preview.png (8x, checkered, for the
owner) and frames.json (size, names, and with --palette the palette index of every pixel,
one character per pixel, '.' = transparent, '1'..'9','a'.. = index in base 36).
--palette reads every #rrggbb or #rrggbbaa token of a file in order; the position is the
index, tokens with alpha 00 are kept as transparent slots and never matched.
"""
import argparse
import json
import os
import re
import sys

import numpy as np
from PIL import Image


def load_palette(path):
    text = open(path, encoding="utf-8").read()
    cols = []
    for m in re.finditer(r"#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?(?![0-9a-fA-F])", text):
        rgb = tuple(int(m.group(1)[i:i + 2], 16) for i in (0, 2, 4))
        cols.append(None if m.group(2) and int(m.group(2), 16) == 0 else rgb)
    return cols


def background_mask(rgb, key):
    r, g, b = (rgb[..., i].astype(int) for i in range(3))
    if key == "auto":
        corners = np.concatenate([rgb[:4, :4].reshape(-1, 3), rgb[-4:, -4:].reshape(-1, 3)])
        key = "green" if corners[:, 1].mean() > 150 and corners[:, 0].mean() < 120 else "black"
    if key == "green":
        return (g > 140) & (g - np.maximum(r, b) > 70), key
    return np.maximum(np.maximum(r, g), b) < 36, key


def runs(profile, min_gap):
    """Spans of True in a 1D profile, joined across gaps shorter than min_gap."""
    spans, start, gap = [], None, 0
    for i, on in enumerate(profile):
        if on:
            if start is None:
                start = i
            gap = 0
            end = i
        elif start is not None:
            gap += 1
            if gap >= min_gap:
                spans.append((start, end + 1))
                start = None
    if start is not None:
        spans.append((start, end + 1))
    return spans


def merge_to(spans, count):
    while count and len(spans) > count:
        gaps = [spans[i + 1][0] - spans[i][1] for i in range(len(spans) - 1)]
        i = int(np.argmin(gaps))
        spans[i:i + 2] = [(spans[i][0], spans[i + 1][1])]
    return spans


def find_sprites(solid, count):
    h, w = solid.shape
    min_gap = max(3, w // 200)
    boxes = []
    for y0, y1 in runs(solid.any(axis=1), min_gap):
        cols = runs(solid[y0:y1].any(axis=0), min_gap)
        for x0, x1 in cols:
            ys = np.where(solid[y0:y1, x0:x1].any(axis=1))[0]
            boxes.append((x0, y0 + ys[0], x1, y0 + ys[-1] + 1))
    # drop specks (stray pixels, compression noise)
    big = max((b[2] - b[0]) * (b[3] - b[1]) for b in boxes) if boxes else 0
    boxes = [b for b in boxes if (b[2] - b[0]) * (b[3] - b[1]) > big * 0.02]
    if count and len(boxes) > count:
        spans = merge_to([(b[0], b[2]) for b in boxes], count)
        boxes = []
        for x0, x1 in spans:
            ys = np.where(solid[:, x0:x1].any(axis=1))[0]
            boxes.append((x0, ys[0], x1, ys[-1] + 1))
    return boxes


def snap(rgba, palette):
    out = rgba.copy()
    idx = np.zeros(rgba.shape[:2], dtype=int)
    usable = [(i, c) for i, c in enumerate(palette) if c is not None]
    pal = np.array([c for _, c in usable], dtype=float)
    ids = np.array([i for i, _ in usable])
    px = rgba[..., :3].reshape(-1, 3).astype(float)
    # weighted RGB distance, close enough to perceived difference for small palettes
    d = ((px[:, None, :] - pal[None, :, :]) ** 2 * np.array([0.3, 0.59, 0.11])).sum(axis=2)
    best = d.argmin(axis=1)
    out[..., :3] = pal[best].reshape(rgba.shape[:2] + (3,)).astype(np.uint8)
    idx[:] = ids[best].reshape(rgba.shape[:2])
    idx[rgba[..., 3] == 0] = 0
    return out, idx


def outline(rgba, idx, color, index):
    solid = rgba[..., 3] > 0
    grow = np.zeros_like(solid)
    grow[1:, :] |= solid[:-1, :]
    grow[:-1, :] |= solid[1:, :]
    grow[:, 1:] |= solid[:, :-1]
    grow[:, :-1] |= solid[:, 1:]
    ring = grow & ~solid
    rgba[ring] = (*color, 255)
    if idx is not None:
        idx[ring] = index


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("sheet")
    ap.add_argument("outdir")
    ap.add_argument("--size", required=True, help="frame size WxH in game pixels")
    ap.add_argument("--key", default="auto", choices=["auto", "green", "black"])
    ap.add_argument("--count", type=int, default=0, help="expected number of figures")
    ap.add_argument("--names", default="", help="comma separated frame names")
    ap.add_argument("--anchor", default="bottom", choices=["bottom", "center"])
    ap.add_argument("--palette", default="")
    ap.add_argument("--outline", type=int, default=-1, help="palette index of the outline, -1 = none")
    ap.add_argument("--fit", type=float, default=1.0, help="share of the frame the largest figure fills")
    ap.add_argument("--mirror", default="", help="extra frames as source:new, flipped left-right")
    a = ap.parse_args()

    fw, fh = (int(v) for v in a.size.lower().split("x"))
    img = np.array(Image.open(a.sheet).convert("RGBA"))
    bg, key = background_mask(img[..., :3], a.key)
    solid = ~bg & (img[..., 3] > 0)
    if key == "green":
        # green spill: the soft rim next to the key takes a green tint, pull it back
        near = bg.copy()
        for _ in range(2):
            near[1:, :] |= near[:-1, :].copy()
            near[:-1, :] |= near[1:, :].copy()
            near[:, 1:] |= near[:, :-1].copy()
            near[:, :-1] |= near[:, 1:].copy()
        rim = near & solid
        rb = np.maximum(img[..., 0], img[..., 2])
        img[..., 1] = np.where(rim, np.minimum(img[..., 1], rb), img[..., 1])
    boxes = find_sprites(solid, a.count)
    if not boxes:
        sys.exit("no figures found")
    if a.count and len(boxes) != a.count:
        print(f"warning: found {len(boxes)} figures, expected {a.count}", file=sys.stderr)
    names = [n for n in a.names.split(",") if n] or [f"f{i}" for i in range(len(boxes))]
    names = (names + [f"f{i}" for i in range(len(names), len(boxes))])[: len(boxes)]

    margin = 1 if a.outline >= 0 else 0
    big_w = max(b[2] - b[0] for b in boxes)
    big_h = max(b[3] - b[1] for b in boxes)
    scale = min((fw - 2 * margin) / big_w, (fh - 2 * margin) / big_h) * a.fit

    palette = load_palette(a.palette) if a.palette else None
    out_col = palette[a.outline] if palette and a.outline >= 0 else (11, 10, 18)
    os.makedirs(a.outdir, exist_ok=True)
    frames, data = {}, {}
    for name, (x0, y0, x1, y1) in zip(names, boxes):
        crop = img[y0:y1, x0:x1].copy()
        crop[..., 3] = np.where(bg[y0:y1, x0:x1], 0, crop[..., 3])
        crop[..., :3] = np.where(crop[..., 3:4] == 0, 0, crop[..., :3])
        tw, th = max(1, round((x1 - x0) * scale)), max(1, round((y1 - y0) * scale))
        small = np.array(Image.fromarray(crop).resize((tw, th), Image.BOX))
        small[..., 3] = np.where(small[..., 3] >= 128, 255, 0)
        frame = np.zeros((fh, fw, 4), dtype=np.uint8)
        ox = (fw - tw) // 2
        oy = fh - margin - th if a.anchor == "bottom" else (fh - th) // 2
        frame[oy:oy + th, ox:ox + tw] = small
        idx = None
        if palette:
            frame, idx = snap(frame, palette)
            frame[..., 3] = np.where(idx > 0, 255, 0)
        if a.outline >= 0:
            outline(frame, idx, out_col, a.outline)
        frames[name] = frame
        if idx is not None:
            data[name] = idx
    for pair in [p for p in a.mirror.split(",") if p]:
        src, new = pair.split(":")
        frames[new] = frames[src][:, ::-1].copy()
        if src in data:
            data[new] = data[src][:, ::-1].copy()

    for name, frame in frames.items():
        Image.fromarray(frame).save(os.path.join(a.outdir, f"{name}.png"))
    z = 8
    pv = Image.new("RGBA", ((fw + 2) * z * len(frames), (fh + 2) * z), (44, 44, 52, 255))
    for i, frame in enumerate(frames.values()):
        big = Image.fromarray(frame).resize((fw * z, fh * z), Image.NEAREST)
        pv.alpha_composite(big, (i * (fw + 2) * z + z, z))
    pv.save(os.path.join(a.outdir, "preview.png"))
    digits = "0123456789abcdefghijklmnopqrstuvwxyz"
    meta = {"source": os.path.basename(a.sheet), "key": key, "size": [fw, fh], "names": list(frames)}
    if data:
        meta["pixels"] = {n: ["".join("." if v == 0 else digits[v] for v in row) for row in d] for n, d in data.items()}
    with open(os.path.join(a.outdir, "frames.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=1)
    print(f"{len(frames)} frames ({key} background) -> {a.outdir}")


if __name__ == "__main__":
    main()
