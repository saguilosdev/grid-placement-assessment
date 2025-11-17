export type Direction = 'NORTH' | 'EAST' | 'SOUTH' | 'WEST';

export interface Placement {
  x: number;
  y: number;
  direction: Direction;
}
