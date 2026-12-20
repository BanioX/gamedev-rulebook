/**
 * Reading and writing the save (localStorage). For the app stores add Capacitor Preferences here
 * (see Chipstorm src/platform/storage.ts). Test builds use their own key: VITE_SAVE_KEY=<name>.
 */
import { fresh, migrate, type SaveData } from '../core/save';
import type { Lang } from '../i18n';

export const SAVE_KEY: string = import.meta.env.VITE_SAVE_KEY || '__GAME_SLUG__-save';
const DEVICE_KEY = '__GAME_SLUG__-device';

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? migrate(JSON.parse(raw)) : fresh();
  } catch {
    return fresh();
  }
}
export function writeSave(s: SaveData): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(s));
  } catch {
    /* full or blocked */
  }
}

/** Device settings, kept apart from the save. */
export interface Device {
  lang: Lang | null;
}
export function loadDevice(): Device {
  try {
    return { lang: null, ...(JSON.parse(localStorage.getItem(DEVICE_KEY) ?? '{}') as Partial<Device>) };
  } catch {
    return { lang: null };
  }
}
export function writeDevice(d: Device): void {
  try {
    localStorage.setItem(DEVICE_KEY, JSON.stringify(d));
  } catch {
    /* full or blocked */
  }
}

/** Download the save as a JSON file. */
export function exportSave(s: SaveData): void {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 1)], { type: 'application/json' }));
  a.download = `__GAME_SLUG__-save-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
/** Pick a file and read it as a save (always through migrate). */
export function importSave(): Promise<SaveData | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return resolve(null);
      try {
        resolve(migrate(JSON.parse(await file.text())));
      } catch {
        resolve(null);
      }
    };
    input.click();
  });
}
