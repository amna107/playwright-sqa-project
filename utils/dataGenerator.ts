/** Returns a string made of `ch` repeated exactly `length` times (used for BVA tests). */
export function stringOfLength(length: number, ch = 'a'): string {
  return ch.repeat(length);
}

/** Returns a numeric string of exactly `length` digits (used for phone BVA tests). */
export function digitsOfLength(length: number): string {
  return '0123456789'.repeat(Math.ceil(length / 10)).slice(0, length);
}

/** Unique subject so a message can be found again in the admin panel. */
export function uniqueSubject(prefix = 'Auto Subject'): string {
  return `${prefix} ${Date.now()}`;
}
