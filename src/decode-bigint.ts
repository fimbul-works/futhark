/**
 * Decodes a BigInt from a specified alphabet string.
 *
 * If your aphabet contains special glyphs, like emojis,
 * use {@link decodeBigIntFromGlyphs} instead.
 *
 * @param {string} str - The alphabet-encoded string to decode.
 * @param {string} alphabet - The alphabet to use for decoding.
 * @returns {bigint} The decoded BigInt.
 */
export function decodeBigInt(str: string, alphabet: string): bigint {
  const len = BigInt(alphabet.length);

  let result = 0n,
    digit: number;

  for (const c of str) {
    digit = alphabet.indexOf(c);
    if (digit === -1) throw new Error(`Invalid character: ${c}`);
    result = result * len + BigInt(digit);
  }

  return result;
}
