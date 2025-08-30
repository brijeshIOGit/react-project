import { Sum } from '../Sum';

test('Sum function should calculate the summ of 2 numbers', () => {
  const result = Sum(3, 4);
  expect(result).toBe(7);
});
