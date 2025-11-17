import type { Direction, Placement } from './types';

const DIRECTIONS: Direction[] = ['NORTH', 'EAST', 'SOUTH', 'WEST'];

export class PlacementParseError extends Error {}

export const parsePlacement = (input: string): Placement => {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new PlacementParseError('Placement is required.');
  }

  const parts = trimmed.split(/\s+/);
  if (parts.length !== 2) {
    throw new PlacementParseError('Invalid format. Use "x,y DIRECTION".');
  }

  const [coordsPart, directionPartRaw] = parts;
  const [xRaw, yRaw] = coordsPart.split(',');
  if (xRaw == null || yRaw == null) {
    throw new PlacementParseError('Coordinates must be in "x,y" format.');
  }

  const x = Number(xRaw);
  const y = Number(yRaw);

  if (!Number.isInteger(x) || !Number.isInteger(y)) {
    throw new PlacementParseError('Coordinates must be integers.');
  }

  if (x < 0 || x > 4 || y < 0 || y > 4) {
    throw new PlacementParseError('Coordinates must be between 0 and 4.');
  }

  const direction = directionPartRaw.toUpperCase() as Direction;
  if (!DIRECTIONS.includes(direction)) {
    throw new PlacementParseError(
      'Direction must be one of NORTH, EAST, SOUTH, WEST.'
    );
  }

  return { x, y, direction };
};
