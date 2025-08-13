import { ERROR_VALUE } from './../../error';
import { toDecimalOrThrow } from '../../helper/decimal';

export const SYMBOL = '+';

export default function func(first, ...rest) {
  // Build the accumulator from the first arg, then add the rest
  const sum = rest.reduce((acc, v) => acc.add(toDecimalOrThrow(v)), toDecimalOrThrow(first));

  // Robustness (usually unnecessary because invalids are filtered earlier)
  if (!sum.isFinite() || sum.isNaN?.()) {
    throw Error(ERROR_VALUE);
  }
  return sum.toNumber();
}

func.SYMBOL = SYMBOL;
