import { describe, it, expect } from 'vitest';
import { parsePlacement, PlacementParseError } from './parsePlacement';

describe('parsePlacement', () => {
  it('parses a valid placement', () => {
    const result = parsePlacement('2,3 NORTH');
    expect(result).toEqual({ x: 2, y: 3, direction: 'NORTH' });
  });

  it('trims spaces and is case-insensitive for direction', () => {
    const result = parsePlacement(' 0,4 south ');
    expect(result).toEqual({ x: 0, y: 4, direction: 'SOUTH' });
  });

  it('throws on invalid format', () => {
    expect(() => parsePlacement('invalid')).toThrow(PlacementParseError);
  });

  it('throws on out-of-range coordinates', () => {
    expect(() => parsePlacement('5,0 NORTH')).toThrow(PlacementParseError);
  });

  it('throws on invalid direction', () => {
    expect(() => parsePlacement('1,1 NORTHEAST')).toThrow(PlacementParseError);
  });
});
