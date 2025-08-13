import Decimal from 'decimal.js';
import { toNumber } from './number';
import { ERROR_VALUE } from '../error';

export function toDecimalOrThrow(v) {
  const n = toNumber(v);
  if (typeof n !== 'number' || Number.isNaN(n)) {
    throw Error(ERROR_VALUE);
  }
  // Build from a decimal string to avoid IEEE-754 artifacts
  return new Decimal(String(n));
}

export function parseNumber(v) {
  const n = toNumber(v);
  const isNumeric = typeof n === 'number' && !Number.isNaN(n);
  return [isNumeric, n];
}

export function toDecimal(n) {
  return new Decimal(String(n)); // avoid binary FP artifacts
}

// Case-insensitive string compare like Excel’s default (EXACT is case-sensitive, "=" isn’t)
export function eqText(a, b) {
  return String(a).toLowerCase() === String(b).toLowerCase();
}

export function cmpText(a, b) {
  // negative => a < b, 0 => equal, positive => a > b
  return String(a).localeCompare(String(b), undefined, { sensitivity: 'base' });
}