import { describe, it, expect } from 'vitest';
import { capitalize, sumAll, uniq } from '../src/utils';

describe('capitalize', () => {
  it('trims và viết hoa chữ cái đầu', () => {
    expect(capitalize(' hello')).toBe('Hello');
  });

  it('chuỗi rỗng hoặc chỉ khoảng trắng → trả về chuỗi rỗng', () => {
    expect(capitalize('   ')).toBe('');
    expect(capitalize('')).toBe('');
  });

  it('chuỗi đã viết hoa → giữ nguyên', () => {
    expect(capitalize('World')).toBe('World');
  });

  it('ném TypeError nếu input không phải string', () => {
    expect(() => capitalize(123 as unknown as string)).toThrow(TypeError);
  });
});

describe('sumAll', () => {
  it('tính tổng các số và bỏ qua 0', () => {
    expect(sumAll([1, 2, 0, 3])).toBe(6);
  });

  it('mảng rỗng → trả về 0', () => {
    expect(sumAll([])).toBe(0);
  });

  it('số âm tính đúng', () => {
    expect(sumAll([-1, -2, 3])).toBe(0);
  });

  it('ném TypeError nếu input không phải mảng', () => {
    expect(() => sumAll('abc' as unknown as number[])).toThrow(TypeError);
  });
});

describe('uniq', () => {
  it('loại bỏ số trùng lặp (primitives)', () => {
    expect(uniq([1, 1, 2, 3, 3])).toEqual([1, 2, 3]);
  });

  it('hoạt động với chuỗi', () => {
    expect(uniq(['a', 'a', 'b'])).toEqual(['a', 'b']);
  });

  it('mảng không có trùng → giữ nguyên', () => {
    expect(uniq([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it('ném TypeError nếu input không phải mảng', () => {
    expect(() => uniq('abc' as unknown as string[])).toThrow(TypeError);
  });
});
