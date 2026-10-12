import { decodeBuffer } from "./decode-buffer.js";

/**
 * Decodes an encoded string into a string using an arbitrary alphabet.
 *
 * See {@link decodeBuffer} for more information.
 *
 * @param {string} encodedText - The encoded text to decode.
 * @param {string} alphabet - The alphabet to use for encoding.
 * @returns {string} The decoded text.
 */
export function decodeString(encodedText: string, alphabet: string): string {
  return new TextDecoder().decode(decodeBuffer(encodedText, alphabet));
}
