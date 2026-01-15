
import { divide } from '../src/calculator.js';

test('divides two numbers correctly', () => {
    expect(divide(6, 3)).toBe(2);
});

test('throws error if arguments are not numbers', () => {
    expect(() => divide('a', 3)).toThrow(TypeError);
});

test('throws error if arguments are NaN', () => {
    expect(() => divide(NaN, 3)).toThrow(TypeError);
});

test('throws error if division by zero', () => {
    expect(() => divide(6, 0)).toThrow(RangeError);
});

test('throws error if both arguments invalid', () => {
    expect(() => divide('a', 'b')).toThrow(TypeError);
});
