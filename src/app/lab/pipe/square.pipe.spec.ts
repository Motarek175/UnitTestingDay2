import { SquarePipeForLab } from './square-pipe';

describe('Testing SquarePipeForLab', () => {
  let pipe: SquarePipeForLab;
  beforeEach(() => {
    pipe = new SquarePipeForLab();
  });

  it('return square of number if passing actual number', () => {
    const result = pipe.transform(4);
    expect(result).toBe(16);
  });

  it('return square of number if passing string number', () => {
    const result = pipe.transform('5');
    expect(result).toBe(25);
  });

  it('return "not a number" if passing generic string', () => {
    const result = pipe.transform('hello');
    expect(result).toBe('not a number');
  });
});