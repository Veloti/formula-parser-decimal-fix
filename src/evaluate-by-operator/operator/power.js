import { ERROR_NUM, ERROR_VALUE } from './../../error';
import { toDecimalOrThrow } from '../../helper/decimal';

export const SYMBOL = '^';

export default function func(first, ...rest) {
  // Left-associative: a ^ b ^ c  === (a ^ b) ^ c  (matches existing reduce behavior)
  let acc = toDecimalOrThrow(first);

  for (const v of rest) {
    const exp = toDecimalOrThrow(v);

    // Excel-style restrictions:
    // - Negative base with non-integer exponent -> #NUM!
    if (acc.isNegative() && !exp.isInteger()) {
      throw Error(ERROR_NUM);
    }
    // - 0^0 -> #NUM! (Excel treats as invalid)
    if (acc.isZero() && exp.isZero()) {
      throw Error(ERROR_NUM);
    }

    acc = acc.pow(exp);
  }

  if (!acc.isFinite() || (acc.isNaN && acc.isNaN())) {
    // If something still went off the rails, surface a value error
    throw Error(ERROR_VALUE);
  }

  return acc.toNumber();
}

func.SYMBOL = SYMBOL;
