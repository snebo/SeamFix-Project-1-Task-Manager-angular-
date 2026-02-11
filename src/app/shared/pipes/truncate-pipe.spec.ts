import { TruncatePipe } from './truncate-pipe';

describe('TruncatePipe', () => {
  it('should truncate long text and add ellipsis', () => {
    const pipe = new TruncatePipe();
    expect(pipe.transform('abcdefghij', 5)).toBe('abcde…');
  });

  it('should return original if shorter than limit', () => {
    const pipe = new TruncatePipe();
    expect(pipe.transform('abc', 5)).toBe('abc');
  });
});
