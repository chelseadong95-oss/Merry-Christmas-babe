export enum TreeState {
  CHAOS = 'CHAOS',
  FORMED = 'FORMED'
}

export interface OrnamentData {
  id: number;
  type: 'ball' | 'gift' | 'light';
  color: string;
  weight: number;
  chaosPos: [number, number, number];
  targetPos: [number, number, number];
  scale: number;
}

export interface PhotoData {
  id: string;
  url: string;
  chaosPos: [number, number, number];
  targetPos: [number, number, number];
  addedAt: number;
}
