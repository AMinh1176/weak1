/**
 * Viết hoa chữ cái đầu của chuỗi, trim khoảng trắng hai đầu.
 * @param input - Chuỗi đầu vào
 * @returns Chuỗi đã được viết hoa chữ cái đầu
 * @throws {TypeError} Nếu input không phải string
 * @example capitalize(' hello world') // 'Hello world'
 */
export function capitalize(input: string): string {
  if (typeof input !== 'string') throw new TypeError('input must be string');
  if (!input.trim()) return '';
  const [first, ...rest] = input.trim();
  return first.toUpperCase() + rest.join('');
}

/**
 * Tính tổng tất cả phần tử trong mảng số, bỏ qua giá trị falsy.
 * @param nums - Mảng số đầu vào
 * @returns Tổng các số trong mảng
 * @throws {TypeError} Nếu nums không phải mảng
 * @example sumAll([1, 2, 0, 3]) // 6
 */
export function sumAll(nums: number[]): number {
  if (!Array.isArray(nums)) throw new TypeError('nums must be number[]');
  return nums.reduce((acc, n) => acc + Number(n || 0), 0);
}

/**
 * Loại bỏ phần tử trùng lặp trong mảng.
 * @param arr - Mảng đầu vào
 * @returns Mảng mới không có phần tử trùng
 * @throws {TypeError} Nếu arr không phải mảng
 * @example uniq([1, 1, 2, 3, 3]) // [1, 2, 3]
 */
export function uniq<T>(arr: T[]): T[] {
  if (!Array.isArray(arr)) throw new TypeError('arr must be array');
  return Array.from(new Set(arr));
}
