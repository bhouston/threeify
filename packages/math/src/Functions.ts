/**
 * @requires min <= max && !Number.isNaN(value)
 * @ensures min <= result && result <= max
 * @ensures value >= min || result === min
 * @ensures value <= max || result === max
 * @ensures value < min || value > max || result === value
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * @requires !Number.isNaN(value)
 * @ensures 0 <= result && result <= 1
 * @ensures value > 0 || result === 0
 * @ensures value < 1 || result === 1
 * @ensures value < 0 || value > 1 || result === value
 */
export function saturate(value: number) {
  return clamp(value, 0, 1);
}

// euclidean modulo, works with negative numbers
// https://stackoverflow.com/a/17323608/1314762
export function positiveModulo(value: number, period: number) {
  return ((value % period) + period) % period;
}
/**
 * @requires Number.isFinite(a) && Number.isFinite(b)
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === a
 * @ensures t !== 1 || result === b
 */
export function lerp(a: number, b: number, t: number): number {
  return (1 - t) * a + t * b;
}
/**
 * @requires Number.isFinite(a) && Number.isFinite(b)
 * @ensures result >= 0
 * @ensures (result === 0) === (a === b)
 */
export function delta(a: number, b: number): number {
  return Math.abs(a - b);
}

/**
 * @requires Number.isFinite(degrees)
 * @ensures degrees !== 1 || result === Math.PI / 180
 * @ensures degrees !== 0 || result === 0
 * @ensures degrees !== 180 || result === Math.PI
 * @ensures degrees < 0 || result >= 0
 * @ensures degrees > 0 || result <= 0
 */
export function degToRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * @requires Number.isFinite(radian)
 * @ensures radian !== 1 || result === 180 / Math.PI
 * @ensures radian !== 0 || result === 0
 * @ensures radian !== Math.PI || result === 180
 * @ensures radian < 0 || result >= 0
 * @ensures radian > 0 || result <= 0
 */
export function radToDeg(radian: number): number {
  return radian * (180 / Math.PI);
}

/**
 * The bitwise test uses the low 32 bits. Within the unsigned 32-bit
 * domain, one is the only odd power of two.
 * @numeric int
 * @requires value >= 0 && value <= 4294967295
 * @ensures value !== 0 || !result
 * @ensures value !== 1 || result
 * @ensures value <= 1 || value % 2 === 0 || !result
 */
export function isPow2(value: number): boolean {
  return (value & (value - 1)) === 0 && value !== 0;
}

export function ceilPow2(value: number): number {
  return 2 ** Math.ceil(Math.log2(value));
}

export function floorPow2(value: number): number {
  return 2 ** Math.floor(Math.log2(value));
}

const cSeparator = /[^\d+.-]+/;

export function parseSafeFloat(text: string, fallback = 0): number {
  try {
    return Number.parseFloat(text);
  } catch {
    return fallback;
  }
}
export function parseSafeFloats(text: string, fallback = 0): number[] {
  return text
    .split(cSeparator)
    .filter(Boolean)
    .map((value) => parseSafeFloat(value, fallback));
}

/**
 * @ensures result.startsWith('[') && result.endsWith(']')
 * @ensures elements.length !== 0 || result === '[]'
 */
export function toSafeString(elements: number[]): string {
  return `[${elements.join(',')}]`;
}

export const EPSILON = 0.000001; // chosen from gl-matrix

/**
 * @requires Number.isFinite(a) && Number.isFinite(b)
 * @ensures result === (-tolerance < a - b && a - b < tolerance)
 */
export function equalsTolerance(a: number, b: number, tolerance: number = EPSILON): boolean {
  return Math.abs(a - b) < tolerance;
}

// taken from gl-matrix
/**
 * @requires Number.isFinite(a) && Number.isFinite(b)
 * @ensures a !== b || result
 * @ensures Math.abs(a) > 1 || Math.abs(b) > 1 || result === (Math.abs(a - b) <= EPSILON)
 * @ensures a !== 0 || Math.abs(b) < 1 || !result
 */
export function equalsAutoTolerance(a: number, b: number): boolean {
  return Math.abs(a - b) <= EPSILON * Math.max(1, Math.abs(a), Math.abs(b));
}
