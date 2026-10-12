/**
 * Decodes a string back to a Uint8Array buffer using an arbitrary alphabet.
 *
 * Restores leading zero bytes encoded as instances of `alphabet[0]` (matching
 * standard Base-X / Bitcoin Base58 conventions).
 *
 * Notice on Buffer Size & BigInt Limitations:
 * Under the hood, this function converts the decoded characters into an arbitrary-precision `BigInt`.
 * - Engine Limits: JavaScript engines enforce internal maximum sizes for `BigInt`
 *   (e.g., V8 / Node.js limits BigInt to 1,073,741,823 bits (~128 MB), whereas Firefox
 *   SpiderMonkey historically limits BigInt to 1,048,576 bits (~128 KB)). Exceeding the engine
 *   limit will throw a `RangeError: Maximum BigInt size exceeded`.
 * - Performance: Radix conversion using arbitrary-precision arithmetic has O(n²) time
 *   complexity. It is optimal for UUIDs, cryptographic hashes/keys, tokens, and payloads
 *   up to several kilobytes. For large multi-megabyte streams, fixed-block codecs (like Base-64)
 *   are recommended.
 *
 * @param {string} str - The alphabet-encoded string to decode.
 * @param {string} alphabet - The alphabet to use for decoding.
 * @returns {Uint8Array} The decoded Uint8Array buffer.
 */
export function decodeBuffer(str: string, alphabet: string): Uint8Array {
  if (str.length === 0) return new Uint8Array(0);

  // Count leading zero bytes
  const zeroChar = alphabet.charAt(0);
  let leadingZeros = 0;
  while (leadingZeros < str.length && str.charAt(leadingZeros) === zeroChar) {
    leadingZeros++;
  }

  const rest = str.slice(leadingZeros);
  if (rest.length === 0) return new Uint8Array(leadingZeros);

  // Convert base N to BigInt
  const len = BigInt(alphabet.length);
  let num = 0n;
  for (const c of rest) {
    const digit = alphabet.indexOf(c);
    if (digit === -1) throw new Error(`Invalid character: ${c}`);
    num = num * len + BigInt(digit);
  }

  // Convert BigInt back to bytes
  const bytes: number[] = [];
  while (num > 0n) {
    bytes.push(Number(num & 0xffn));
    num >>= 8n;
  }
  bytes.reverse();

  const result = new Uint8Array(leadingZeros + bytes.length);
  result.set(bytes, leadingZeros);
  return result;
}
