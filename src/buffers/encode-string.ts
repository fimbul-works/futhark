import { encodeBuffer } from "./encode-buffer.js";

/**
 * Encodes a string into an encoded string using an arbitrary alphabet.
 *
 * See {@link encodeBuffer} for more information.
 *
 * @param {string} text - The text to encode.
 * @param {string} alphabet - The alphabet to use for encoding.
 * @returns {string} The alphabet encoded string.
 */
export function encodeString(text: string, alphabet: string): string {
  return encodeBuffer(new TextEncoder().encode(text), alphabet);
}
