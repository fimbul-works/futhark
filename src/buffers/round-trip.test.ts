import { describe, expect, it } from "vitest";
import {
  BASE58_ALPHABET,
  BASE62_ALPHABET,
  BASE64_ALPHABET,
  BRAILLE_ALPHABET,
  CROCKFORD_BASE32_ALPHABET,
  DICE_ALPHABET,
  DNA_ALPHABET,
  FUTHARK_ALPHABET,
  GLAGOLITIC_ALPHABET,
  HEXAGRAM_ALPHABET,
  OGHAM_ALPHABET,
  TRIGRAM_ALPHABET,
  URL_SAFE_BASE64_ALPHABET,
  Z85_ALPHABET,
  ZODIAC_ALPHABET,
} from "../alphabets/index.js";
import { decodeBuffer } from "./decode-buffer.js";
import { decodeString } from "./decode-string.js";
import { encodeBuffer } from "./encode-buffer.js";
import { encodeString } from "./encode-string.js";

const builtInAlphabets = [
  { name: "Base58", alphabet: BASE58_ALPHABET },
  { name: "Base62", alphabet: BASE62_ALPHABET },
  { name: "Base64", alphabet: BASE64_ALPHABET },
  { name: "URLSafeBase64", alphabet: URL_SAFE_BASE64_ALPHABET },
  { name: "Braille", alphabet: BRAILLE_ALPHABET },
  { name: "CrockfordBase32", alphabet: CROCKFORD_BASE32_ALPHABET },
  { name: "Dice", alphabet: DICE_ALPHABET },
  { name: "DNA", alphabet: DNA_ALPHABET },
  { name: "Futhark", alphabet: FUTHARK_ALPHABET },
  { name: "Glagolitic", alphabet: GLAGOLITIC_ALPHABET },
  { name: "Hexagram", alphabet: HEXAGRAM_ALPHABET },
  { name: "Ogham", alphabet: OGHAM_ALPHABET },
  { name: "Trigram", alphabet: TRIGRAM_ALPHABET },
  { name: "Z85", alphabet: Z85_ALPHABET },
  { name: "Zodiac", alphabet: ZODIAC_ALPHABET },
];

const customAlphabets = [
  { name: "Binary (Base-2)", alphabet: "01" },
  { name: "Hexadecimal (Base-16)", alphabet: "0123456789abcdef" },
  { name: "Decimal (Base-10)", alphabet: "0123456789" },
];

const allAlphabets = [...builtInAlphabets, ...customAlphabets];

const testBuffers = [
  { name: "empty buffer", buffer: new Uint8Array([]) },
  { name: "single zero byte", buffer: new Uint8Array([0]) },
  { name: "multiple leading zeros", buffer: new Uint8Array([0, 0, 0]) },
  { name: "single non-zero byte (1)", buffer: new Uint8Array([1]) },
  { name: "single non-zero byte (127)", buffer: new Uint8Array([127]) },
  { name: "single non-zero byte (128)", buffer: new Uint8Array([128]) },
  { name: "single non-zero byte (255)", buffer: new Uint8Array([255]) },
  { name: "leading zero with single non-zero byte", buffer: new Uint8Array([0, 1]) },
  { name: "three leading zeros with values", buffer: new Uint8Array([0, 0, 0, 42]) },
  { name: "leading, internal, and trailing zeros", buffer: new Uint8Array([0, 0, 255, 0, 128, 0]) },
  { name: "sequential small bytes", buffer: new Uint8Array([1, 2, 3, 4, 5]) },
  { name: "trailing zeros", buffer: new Uint8Array([42, 0, 0]) },
  { name: "alternating zeros and values", buffer: new Uint8Array([0, 1, 0, 2, 0, 3, 0]) },
  {
    name: "16-byte UUID-sized buffer",
    buffer: new Uint8Array([
      0x01, 0x23, 0x45, 0x67, 0x89, 0xab, 0xcd, 0xef, 0xfe, 0xdc, 0xba, 0x98, 0x76, 0x54, 0x32, 0x10,
    ]),
  },
  {
    name: "32-byte hash-sized buffer",
    buffer: Uint8Array.from({ length: 32 }, (_, i) => (i * 37 + 13) & 0xff),
  },
  {
    name: "64-byte signature-sized buffer",
    buffer: Uint8Array.from({ length: 64 }, (_, i) => (i * 73 + 19) & 0xff),
  },
  {
    name: "full 256-byte range (0..255)",
    buffer: Uint8Array.from({ length: 256 }, (_, i) => i),
  },
  {
    name: "UTF-8 text bytes",
    buffer: new TextEncoder().encode("Hello, World! ᚠᚢᚦᚨᚱᚲ"),
  },
];

describe("round-trip buffers", () => {
  for (const { name, alphabet } of allAlphabets) {
    describe(`Alphabet: ${name}`, () => {
      for (const { name: caseName, buffer } of testBuffers) {
        it(`should satisfy round-trip property for ${caseName}`, () => {
          const encoded = encodeBuffer(buffer, alphabet);
          const decoded = decodeBuffer(encoded, alphabet);

          expect(decoded).toEqual(buffer);
        });
      }

      it("should encode leading zero bytes as repetitions of alphabet[0]", () => {
        const leadingZerosCount = 5;
        const buf = new Uint8Array([0, 0, 0, 0, 0, 123]);
        const encoded = encodeBuffer(buf, alphabet);
        const zeroChar = alphabet.charAt(0);

        expect(encoded.startsWith(zeroChar.repeat(leadingZerosCount))).toBe(true);
        expect(encoded.charAt(leadingZerosCount)).not.toBe(zeroChar);
      });

      it("should decode an all-zero buffer correctly", () => {
        const buf = new Uint8Array([0, 0, 0, 0]);
        const encoded = encodeBuffer(buf, alphabet);
        expect(encoded).toBe(alphabet.charAt(0).repeat(4));
        expect(decodeBuffer(encoded, alphabet)).toEqual(buf);
      });

      it("should handle empty buffer encoding and decoding", () => {
        expect(encodeBuffer(new Uint8Array(0), alphabet)).toBe("");
        expect(decodeBuffer("", alphabet)).toEqual(new Uint8Array(0));
      });
    });
  }
});

describe("decodeBuffer error handling", () => {
  it("should throw an error when encountering characters not in the alphabet", () => {
    expect(() => decodeBuffer("invalid!character?", BASE62_ALPHABET)).toThrow(/Invalid character/);
  });

  it("should throw an error if an invalid character appears after leading zero characters", () => {
    const zeroChar = BASE62_ALPHABET.charAt(0);
    expect(() => decodeBuffer(`${zeroChar}${zeroChar}!?`, BASE62_ALPHABET)).toThrow(/Invalid character/);
  });
});

describe("round-trip strings (encodeString / decodeString)", () => {
  const sampleMessages = [
    "",
    "a",
    "Hello, World!",
    "This is a secret message",
    "Futhark ⚡ ᚠᚢᚦᚨᚱᚲ - ancient runes and esoteric ciphers!",
    "Multi-line\nsecret\tmessage with special chars: !@#$%^&*()",
  ];

  for (const { name, alphabet } of builtInAlphabets) {
    it(`should satisfy round-trip string encoding for ${name}`, () => {
      for (const msg of sampleMessages) {
        const encoded = encodeString(msg, alphabet);
        const decoded = decodeString(encoded, alphabet);
        expect(decoded).toBe(msg);
      }
    });
  }
});
