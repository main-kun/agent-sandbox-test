const sum = require('./sum');

describe('sum function', () => {
  test('sum(1 + 1) should equal 2', () => {
    expect(sum(1, 1)).toBe(2);
  });

  test('sum(5 + 3) should equal 8', () => {
    expect(sum(5, 3)).toBe(8);
  });

  test('sum(0 + 0) should equal 0', () => {
    expect(sum(0, 0)).toBe(0);
  });

  test('sum(-1 + 1) should equal 0', () => {
    expect(sum(-1, 1)).toBe(0);
  });
});
