/**
 * Decodes a number from a specified alphabet string.
 *
 * If your aphabet contains special glyphs, like emojis,
 * use {@link decodeNumberFromGlyphs} instead.
 *
 * @param {string} str - The alphabet-encoded string to decode.
 * @param {string | readonly string[]} alphabet - The alphabet to use for decoding.
 * @returns {number} The decoded number.
 */
export function decodeNumber(str: string, alphabet: string): number {
  const len = alphabet.length;

  let result = 0,
    digit: number;
  for (const c of str) {
    digit = alphabet.indexOf(c);
    if (digit === -1) throw new Error(`Invalid character: ${c}`);
    result = result * len + digit;
  }

  return result;
}
