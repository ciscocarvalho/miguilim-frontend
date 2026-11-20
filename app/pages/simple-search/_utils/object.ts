/**
 * Creates a shallow copy of an object containing only the specified properties.
 *
 * @param obj - The object to copy.
 * @param keys - The properties to keep in the copy.
 * @returns A new object containing only those properties.
 */
export function pick<T extends object, K extends keyof T>(obj: T, ...keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;

  for (const key of keys) {
    result[key] = obj[key];
  }

  return result;
}

/**
 * Creates a shallow copy of an object without the specified properties.
 *
 * @param obj - The object to copy.
 * @param keys - The properties to omit from the copy.
 * @returns A new object containing all properties except those specified.
 */
export function omit<T extends object, K extends keyof T>(obj: T, ...keys: K[]): Omit<T, K> {
  const result = { ...obj };

  for (const key of keys) {
    delete result[key];
  }

  return result;
}
