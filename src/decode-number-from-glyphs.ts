import { toGlyphs } from "./glyphs.js";

/**
 * Decodes a number from a specified alphabet string.
 *
 * This function allows the alphabet to contain non-standard glyphs,
 * like emojis.
 *
 * @param {string} str - The alphabet-encoded string to decode.
 * @param {string | readonly string[]} alphabet - The alphabet to use for decoding.
 * @returns {number} The decoded number.
 */
export function decodeNumberFromGlyphs(str: string, alphabet: string): number {
  const strGlyphs = toGlyphs(str),
    glyphs = toGlyphs(alphabet),
    len = glyphs.length;

  let result = 0,
    digit: number;
  for (const c of strGlyphs) {
    digit = glyphs.indexOf(c);
    if (digit === -1) throw new Error(`Invalid character: ${c}`);
    result = result * len + digit;
  }

  return result;
}
