import { ERROR_DIV_ZERO, ERROR_VALUE } from './../../error';
import { toDecimalOrThrow } from '../../helper/decimal';

export const SYMBOL = '/';

export default function func(first, ...rest) {
  let acc = toDecimalOrThrow(first);

  for (const v of rest) {
    const d = toDecimalOrThrow(v);
    if (d.isZero()) {
      throw Error(ERROR_DIV_ZERO);
    }
    acc = acc.div(d);
  }

  if (!acc.isFinite() || (acc.isNaN && acc.isNaN())) {
    throw Error(ERROR_VALUE);
  }
  return acc.toNumber();
}

func.SYMBOL = SYMBOL;
