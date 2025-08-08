import {toNumber} from './../../helper/number';
import {ERROR_VALUE} from './../../error';
import Decimal from 'decimal.js';

export const SYMBOL = '+';

export default function func(first, ...rest) {
  const result = rest
    .map((n) => new Decimal(n.toString())) 
    .reduce((acc, value) => acc + toNumber(value), toNumber(first));

  if (isNaN(result)) {
    throw Error(ERROR_VALUE);
  }

  return result;
}

func.SYMBOL = SYMBOL;
