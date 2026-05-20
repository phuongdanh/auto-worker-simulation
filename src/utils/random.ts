/**
 * Returns a random number between min and max (inclusive).
 */
export const randomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Returns a random element from an array.
 */
export const randomPick = <T>(array: T[]): T => {
  return array[randomInt(0, array.length - 1)];
};

/**
 * Sleeps for a random duration between min and max milliseconds.
 */
export const randomSleep = async (min: number, max: number): Promise<void> => {
  const duration = randomInt(min, max);
  return new Promise((resolve) => setTimeout(resolve, duration));
};

/**
 * Returns true with a given probability (0 to 1).
 */
export const chance = (probability: number): boolean => {
  return Math.random() < probability;
};
