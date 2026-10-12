/**
 * Encodes a number using a specified alphabet string.
 *
 * If your aphabet contains special glyphs, like emojis,
 * use {@link encodeNumberWithGlyphs} instead.
 *
 * @param {number} num - The number to encode.
 * @param {string} alphabet - The alphabet to use for encoding.
 * @returns {string} The alphabet encoded string.
 */
export function encodeNumber(num: number, alphabet: string): string {
  if (num < 0) throw new Error("Negative numbers are not supported");

  const len = alphabet.length;

  let result = "",
    n = num;
  while (n > 0) {
    result = alphabet.charAt(n % len) + result;
    n = Math.floor(n / len);
  }

  return result || alphabet.charAt(0);
}
