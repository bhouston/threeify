import {
  clamp,
  EPSILON,
  equalsTolerance,
  equalsAutoTolerance,
  degToRad,
  radToDeg,
  parseSafeFloat,
  parseSafeFloats,
  toSafeString,
  delta,
  lerp,
  saturate,
  positiveModulo,
  isPow2,
  ceilPow2,
  floorPow2,
} from './packages/math/src/Functions.ts';
import assert from 'node:assert/strict';
import test from 'node:test';
import { findCounterexample } from '@verifyscript/core';

function check(generate, property) {
  assert.equal(findCounterexample(generate, property, { numRuns: 5000 }), undefined);
}

test('clamping projects onto the requested interval', () => {
  check(
    (int) => ({ x: int(-200, 200) / 10, lo: int(-10, 0), hi: int(0, 10) }),
    ({ x, lo, hi }) => {
      const y = clamp(x, lo, hi);
      return lo <= y && y <= hi && (x >= lo || y === lo) && (x <= hi || y === hi) && (x < lo || x > hi || y === x);
    },
  );
});

test('strict and scale-dependent tolerances agree with their boundaries', () => {
  check(
    (int) => ({ a: int(-100, 100) / 10, steps: int(-12, 12), tolerance: int(0, 10) * EPSILON }),
    ({ a, steps, tolerance }) => {
      const b = a + steps * EPSILON;
      const radius = EPSILON * Math.max(1, Math.abs(a), Math.abs(b));
      return (
        equalsTolerance(a, b, tolerance) === (-tolerance < a - b && a - b < tolerance) &&
        equalsAutoTolerance(a, b) === (-radius <= a - b && a - b <= radius)
      );
    },
  );
});

test('angles round-trip within floating-point precision', () => {
  check(
    (int) => int(-3600, 3600) / 10,
    (x) => Math.abs(radToDeg(degToRad(x)) - x) < 1e-12,
  );
  assert.equal(degToRad(180), Math.PI);
  assert.equal(radToDeg(Math.PI), 180);
});

test('decimal lists round-trip without exponent notation', () => {
  check(
    (int) => Array.from({ length: int(0, 8) }, () => int(-1000, 1000) / 10),
    (values) => {
      const parsed = parseSafeFloats(toSafeString(values));
      return (
        parsed.length === values.length && values.every((x, i) => parsed[i] === x && parseSafeFloat(String(x)) === x)
      );
    },
  );
});

test('interpolation endpoints, distance and saturation', () => {
  check(
    (int) => [int(-100, 100) / 10, int(-100, 100) / 10],
    ([a, b]) => {
      const distance = delta(a, b);
      return (
        lerp(a, b, 0) === a &&
        lerp(a, b, 1) === b &&
        distance >= 0 &&
        (distance === 0) === (a === b) &&
        saturate(a) === clamp(a, 0, 1)
      );
    },
  );
});

test('whole-number periods wrap negative and positive offsets', () => {
  check(
    (int) => [int(-1000, 1000), int(1, 100)],
    ([x, p]) => {
      const r = positiveModulo(x, p);
      return r >= 0 && r < p && Number.isInteger((x - r) / p);
    },
  );
});

test('adjacent powers of two bracket a positive integer', () => {
  check(
    (int) => 2 ** int(1, 30) + int(-1, 1),
    (x) => {
      const lower = floorPow2(x);
      const upper = ceilPow2(x);
      return lower <= x && x <= upper && isPow2(lower) && isPow2(upper) && isPow2(x) === (lower === upper);
    },
  );
});

test('serialized lists preserve brackets and field count', () => {
  check(
    (int) => Array.from({ length: int(0, 10) }, () => [NaN, Infinity, -Infinity, int(-100, 100)][int(0, 3)]),
    (values) => {
      const text = toSafeString(values);
      if (values.length === 0) return text === '[]';
      return (
        text.startsWith('[') &&
        text.endsWith(']') &&
        text.slice(1, -1).split(',').length === values.length &&
        text.length > 2
      );
    },
  );
});

test('the only odd unsigned 32-bit power of two is one', () => {
  check(
    (int) => int(0, 2147483647) * 2 + 1,
    (value) => isPow2(value) === (value === 1),
  );
});
