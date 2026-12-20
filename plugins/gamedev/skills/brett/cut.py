#!/usr/bin/env python3
"""Cut a sprite sheet from an image model into clean game frames.

Run with python3 -I (the picture is untrusted data):
  python3 -I cut.py SHEET OUTDIR --size 24x24 [--key green|black|auto] [--count 5]
      [--names a,b,c] [--anchor bottom|center] [--palette FILE] [--outline N]
      [--mirror a:b,c:d] [--fit 1.0] [--native] [--slots] [--use 1-7,18]

Steps: remove the flat background (pure green or black), split the figures by the empty
columns and rows between them, scale all figures of one sheet by the same factor so they
keep their size relation, snap every pixel to the game palette, add a dark outline.

Output in OUTDIR: one PNG per frame (<name>.png), preview.png (8x, checkered, for the
owner) and frames.json (size, names, and with --palette the palette index of every pixel,
one character per pixel, '.' = transparent, '1'..'9','a'.. = index in base 36).
--palette reads every #rrggbb or #rrggbbaa token of a file in order; the position is the
index, tokens with alpha 00 are kept as transparent slots and never matched. --colors N keeps
only the first N tokens (files that hold more than the game palette, such as brand colours).
--slots splits the sheet into --count equal slots around one shared centre instead of by
empty columns: for effect sheets, whose sparks and rings the column split tears or joins.
--native finds the pixel grid of the picture (image models draw big square pixels) and takes
every grid cell as one game pixel: sharp, nothing averaged. The frame then has the picture's own
size; --size only names the size the frame should show at in the game (frames.json "show").
--use 1-7,18-21,29-32 limits a figure to its own colours (as a pixel artist would): a soft mix of
dark screen and teal light then lands on teal, not on a green the figure never has.
"""
import argparse
import json
import os
import re
import sys

import numpy as np
from PIL import Image


def load_palette(path, limit=0):
    text = open(path, encoding="utf-8").read()
    cols = []
    for m in re.finditer(r"#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?(?![0-9a-fA-F])", text):
        rgb = tuple(int(m.group(1)[i:i + 2], 16) for i in (0, 2, 4))
        cols.append(None if m.group(2) and int(m.group(2), 16) == 0 else rgb)
    cols = cols[:limit] if limit else cols
    if len(cols) > 36:
        sys.exit(f"palette has {len(cols)} colours; give --colors with the size of the game palette (at most 36)")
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


def slot_boxes(solid, count):
    """Equal slots across the sheet, one box per slot, all the same size around the slot
    centre: for effects, whose sparse frames (sparks, rings) the empty-column split tears."""
    h, w = solid.shape
    step = w / count
    cols = solid.any(axis=0)
    rows = np.where(solid.any(axis=1))[0]
    cy = (rows[0] + rows[-1] + 1) / 2
    half_y = max(rows[-1] + 1 - cy, cy - rows[0])
    half_x = 0
    for i in range(count):
        c = (i + 0.5) * step
        xs = np.where(cols[int(i * step):int((i + 1) * step)])[0] + int(i * step)
        if len(xs):
            half_x = max(half_x, c - xs[0], xs[-1] + 1 - c)
    half_x = min(half_x, step / 2)
    boxes = []
    for i in range(count):
        c = (i + 0.5) * step
        boxes.append((max(0, int(c - half_x)), max(0, int(cy - half_y)),
                      min(w, int(np.ceil(c + half_x))), min(h, int(np.ceil(cy + half_y)))))
    return boxes


def grid_size(rgb, solid):
    """Side of one drawn pixel in picture pixels, from the period of the colour edges."""
    ys, xs = np.where(solid)
    area = rgb[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype(float)
    best = []
    for axis in (1, 0):
        prof = np.abs(np.diff(area, axis=axis)).sum(axis=2).sum(axis=1 - axis)
        prof = prof - prof.mean()
        ac = np.correlate(prof, prof, "full")[len(prof) - 1:]
        lag = 3 + int(np.argmax(ac[3:80]))
        best.append(fine_period(prof, lag))
    return float(np.mean(best))


def fine_period(prof, lag):
    """Refine an integer period to a fraction: the comb that hits the most edge energy."""
    pos = np.clip(prof, 0, None)
    score, period = -1.0, float(lag)
    for c in np.arange(lag - 1, lag + 1.0001, 0.02):
        for ph in np.arange(0, c, 0.5):
            hits = np.round(np.arange(ph, len(pos) - 1, c)).astype(int)
            v = pos[hits].sum() / len(hits)
            if v > score:
                score, period = v, c
    return period


def phase(prof, c):
    pos = np.clip(prof - prof.mean(), 0, None)
    best, ph_best = -1.0, 0.0
    for ph in np.arange(0, c, 0.25):
        hits = np.round(np.arange(ph, len(pos) - 1, c)).astype(int)
        v = pos[hits].sum()
        if v > best:
            best, ph_best = v, ph
    return ph_best


def sample_grid(crop, c):
    """One game pixel per grid cell: the median colour of the cell's middle, solid if most of it is."""
    rgb = crop[..., :3].astype(float)
    gx = np.abs(np.diff(rgb, axis=1)).sum(axis=2).sum(axis=0)
    gy = np.abs(np.diff(rgb, axis=0)).sum(axis=2).sum(axis=1)
    px, py = phase(gx, c), phase(gy, c)
    xs = np.arange(px - c if px > 0.5 else px, crop.shape[1], c)
    ys = np.arange(py - c if py > 0.5 else py, crop.shape[0], c)
    out = np.zeros((len(ys), len(xs), 4), dtype=np.uint8)
    q = c / 4
    for j, y in enumerate(ys):
        for i, x in enumerate(xs):
            cell = crop[int(max(0, y + q)):int(max(0, y + c - q)) + 1, int(max(0, x + q)):int(max(0, x + c - q)) + 1]
            if cell.size == 0:
                continue
            solid = cell[..., 3] > 0
            if solid.mean() > 0.5:
                out[j, i, :3] = np.median(cell[..., :3][solid], axis=0)
                out[j, i, 3] = 255
    ys_on, xs_on = np.where(out[..., 3] > 0)
    return out[ys_on.min():ys_on.max() + 1, xs_on.min():xs_on.max() + 1]


def parse_use(text):
    keep = set()
    for part in [p for p in text.split(",") if p]:
        lo, _, hi = part.partition("-")
        keep.update(range(int(lo), int(hi or lo) + 1))
    return keep


def snap(rgba, palette, use=None):
    out = rgba.copy()
    idx = np.zeros(rgba.shape[:2], dtype=int)
    usable = [(i, c) for i, c in enumerate(palette) if c is not None and (not use or i in use)]
    pal = np.array([c for _, c in usable], dtype=float)
    ids = np.array([i for i, _ in usable])
    px = rgba[..., :3].reshape(-1, 3).astype(float)
    # "redmean" distance: cheap and close to perceived difference, keeps teal from turning green
    rm = (px[:, None, 0] + pal[None, :, 0]) / 2
    diff = px[:, None, :] - pal[None, :, :]
    d = (2 + rm / 256) * diff[..., 0] ** 2 + 4 * diff[..., 1] ** 2 + (2 + (255 - rm) / 256) * diff[..., 2] ** 2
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
    ap.add_argument("--colors", type=int, default=0, help="use only the first N colours of the palette file")
    ap.add_argument("--use", default="", help="palette indexes the figure may use, e.g. 1-7,18-21")
    ap.add_argument("--outline", type=int, default=-1, help="palette index of the outline, -1 = none")
    ap.add_argument("--fit", type=float, default=1.0, help="share of the frame the largest figure fills")
    ap.add_argument("--native", action="store_true", help="keep the picture's own pixel grid, no scaling")
    ap.add_argument("--slots", action="store_true",
                    help="split into --count equal slots with one shared centre (effects)")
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
    if a.slots and not a.count:
        sys.exit("--slots needs --count")
    boxes = slot_boxes(solid, a.count) if a.slots else find_sprites(solid, a.count)
    if not boxes:
        sys.exit("no figures found")
    if a.count and len(boxes) != a.count:
        print(f"warning: found {len(boxes)} figures, expected {a.count}", file=sys.stderr)
    names = [n for n in a.names.split(",") if n] or [f"f{i}" for i in range(len(boxes))]
    names = (names + [f"f{i}" for i in range(len(names), len(boxes))])[: len(boxes)]

    margin = 1 if a.outline >= 0 else 0
    show = [fw, fh]
    natives = {}
    if a.native:
        c = grid_size(img[..., :3], solid)
        print(f"pixel grid: {c:.2f} picture pixels per game pixel")
        for name, (x0, y0, x1, y1) in zip(names, boxes):
            crop = img[y0:y1, x0:x1].copy()
            crop[..., 3] = np.where(bg[y0:y1, x0:x1], 0, crop[..., 3])
            natives[name] = sample_grid(crop, c)
        fw = max(n.shape[1] for n in natives.values()) + 2 * margin
        fh = max(n.shape[0] for n in natives.values()) + 2 * margin
    big_w = max(b[2] - b[0] for b in boxes)
    big_h = max(b[3] - b[1] for b in boxes)
    scale = min((fw - 2 * margin) / big_w, (fh - 2 * margin) / big_h) * a.fit

    palette = load_palette(a.palette, a.colors) if a.palette else None
    out_col = palette[a.outline] if palette and a.outline >= 0 else (11, 10, 18)
    os.makedirs(a.outdir, exist_ok=True)
    frames, data = {}, {}
    for name, (x0, y0, x1, y1) in zip(names, boxes):
        crop = img[y0:y1, x0:x1].copy()
        crop[..., 3] = np.where(bg[y0:y1, x0:x1], 0, crop[..., 3])
        crop[..., :3] = np.where(crop[..., 3:4] == 0, 0, crop[..., :3])
        if a.native:
            small = natives[name]
            th, tw = small.shape[:2]
        else:
            tw, th = max(1, round((x1 - x0) * scale)), max(1, round((y1 - y0) * scale))
            small = np.array(Image.fromarray(crop).resize((tw, th), Image.BOX))
            small[..., 3] = np.where(small[..., 3] >= 128, 255, 0)
        frame = np.zeros((fh, fw, 4), dtype=np.uint8)
        ox = (fw - tw) // 2
        oy = fh - margin - th if a.anchor == "bottom" else (fh - th) // 2
        frame[oy:oy + th, ox:ox + tw] = small
        idx = None
        if palette:
            frame, idx = snap(frame, palette, parse_use(a.use))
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
    meta = {"source": os.path.basename(a.sheet), "key": key, "size": [fw, fh], "show": show, "names": list(frames)}
    if data:
        meta["pixels"] = {n: ["".join("." if v == 0 else digits[v] for v in row) for row in d] for n, d in data.items()}
    with open(os.path.join(a.outdir, "frames.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=1)
    print(f"{len(frames)} frames ({key} background) -> {a.outdir}")


if __name__ == "__main__":
    main()
