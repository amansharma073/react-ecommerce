import {it,expect,describe} from 'vitest';
import { formatMoney } from './money';

describe('formatMoney',()=>{
it('format 1999 cents as $19.99',()=>{
    expect(formatMoney(1999)).toBe('$19.99');
});

it('display 2 decimal',()=>{
    expect(formatMoney(-999)).toBe('-$9.99');
    expect(formatMoney(100)).toBe('$1.00');
})
})
