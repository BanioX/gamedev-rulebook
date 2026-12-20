/**
 * Enemies as data. New enemy: one entry here, name and description in src/i18n/de.ts and en.ts
 * (keys enemy.<id>.name and enemy.<id>.desc), then npm run wiki.
 */
export interface EnemyDef {
  id: string;
  hp: number;
  speed: number;
  radius: number;
  color: number;
  /** minute from which it appears */
  from: number;
  /** relative chance among the enemies allowed at that time */
  weight: number;
}

export const ENEMIES: EnemyDef[] = [
  { id: 'drifter', hp: 1, speed: 60, radius: 9, color: 0xc0646e, from: 0, weight: 10 },
  { id: 'runner', hp: 1, speed: 120, radius: 7, color: 0xe0a458, from: 1, weight: 4 },
  { id: 'brute', hp: 6, speed: 40, radius: 16, color: 0x8a6fd1, from: 2, weight: 2 },
];
