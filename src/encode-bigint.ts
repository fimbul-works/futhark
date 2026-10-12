/**
 * Encodes a BigInt using a specified alphabet string.
 *
 * If your aphabet contains special glyphs, like emojis,
 * use {@link encodeBigIntWithGlyphs} instead.
 *
 * @param {bigint} num - The BigInt to encode.
 * @param {string} alphabet - The alphabet to use for encoding.
 * @returns {string} The alphabet encoded string.
 */
export function encodeBigInt(num: bigint, alphabet: string): string {
  if (num < 0n) throw new Error("Negative numbers are not supported");

  const len = BigInt(alphabet.length);

  let result = "",
    n = num;
  while (n > 0n) {
    result = alphabet.charAt(Number(n % len)) + result;
    n /= len;
  }

  return result || alphabet.charAt(0);
}
