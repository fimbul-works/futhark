/**
 * Encodes a Uint8Array buffer into a string using an arbitrary alphabet.
 *
 * Preserves leading zero bytes by prefixing the encoded string with corresponding
 * instances of `alphabet[0]` (matching standard Base-X / Bitcoin Base58 conventions).
 *
 * Notice on Buffer Size & BigInt Limitations:
 * Under the hood, this function converts the buffer into an arbitrary-precision `BigInt`.
 * - Engine Limits: JavaScript engines enforce internal maximum sizes for `BigInt`
 *   (e.g., V8 / Node.js limits BigInt to 1,073,741,823 bits (~128 MB), whereas Firefox
 *   SpiderMonkey historically limits BigInt to 1,048,576 bits (~128 KB)). Exceeding the engine
 *   limit will throw a `RangeError: Maximum BigInt size exceeded`.
 * - Performance: Radix conversion using arbitrary-precision arithmetic has O(n²) time
 *   complexity. It is optimal for UUIDs, cryptographic hashes/keys, tokens, and payloads
 *   up to several kilobytes. For large multi-megabyte streams, fixed-block codecs (like Base-64)
 *   are recommended.
 *
 * @param {Uint8Array} buffer - The buffer to encode.
 * @param {string} alphabet - The alphabet to use for encoding.
 * @returns {string} The alphabet encoded string.
 */
export function encodeBuffer(buffer: Uint8Array, alphabet: string): string {
  if (buffer.length === 0) return "";

  // Count leading zero bytes
  let leadingZeros = 0;
  while (leadingZeros < buffer.length && buffer[leadingZeros] === 0) {
    leadingZeros++;
  }

  // Convert remaining bytes to a BigInt
  let num = 0n;
  for (let i = leadingZeros; i < buffer.length; i++) {
    num = (num << 8n) | BigInt(buffer[i]);
  }

  // Convert BigInt to base N
  const len = BigInt(alphabet.length);
  let encoded = "";
  let n = num;
  while (n > 0n) {
    encoded = alphabet.charAt(Number(n % len)) + encoded;
    n /= len;
  }

  // Prepend leading zero characters
  return alphabet.charAt(0).repeat(leadingZeros) + encoded;
}
