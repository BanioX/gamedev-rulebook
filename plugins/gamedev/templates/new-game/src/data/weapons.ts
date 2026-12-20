/** Weapons as data. The template has one; add more the same way (texts weapon.<id>.name/.desc). */
export interface WeaponDef {
  id: string;
  damage: number;
  /** shots per second */
  rate: number;
  speed: number;
  range: number;
  radius: number;
}

export const WEAPONS: WeaponDef[] = [{ id: 'pulse', damage: 1, rate: 3, speed: 420, range: 320, radius: 4 }];
