import { ERROR_VALUE } from './../../error';
import { toDecimalOrThrow } from '../../helper/decimal';

export const SYMBOL = '*';

export default function func(first, ...rest) {
  let acc = toDecimalOrThrow(first);
  for (const v of rest) {
    acc = acc.mul(toDecimalOrThrow(v));
  }
  if (!acc.isFinite() || (acc.isNaN && acc.isNaN())) {
    throw Error(ERROR_VALUE);
  }
  return acc.toNumber();
}

func.SYMBOL = SYMBOL;
