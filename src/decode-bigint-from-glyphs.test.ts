import { describe, expect, it } from "vitest";
import { BASE62_ALPHABET } from "./alphabets/base62.js";
import { decodeBigIntFromGlyphs } from "./decode-bigint-from-glyphs.js";
import { encodeBigIntWithGlyphs } from "./encode-bigint-with-glyphs.js";

describe("decodeBigIntFromGlyphs", () => {
  const EMOJI_ALPHABET = "😶🙂🙁😐😉😆";
  const HAND_ALPHABET = "👌☝️✌️🤟🖖🖐";

  it("should decode single glyphs correctly", () => {
    expect(decodeBigIntFromGlyphs("😶", EMOJI_ALPHABET)).toBe(0n);
    expect(decodeBigIntFromGlyphs("🙂", EMOJI_ALPHABET)).toBe(1n);
    expect(decodeBigIntFromGlyphs("😆", EMOJI_ALPHABET)).toBe(5n);
    expect(decodeBigIntFromGlyphs("👌", HAND_ALPHABET)).toBe(0n);
    expect(decodeBigIntFromGlyphs("🖐", HAND_ALPHABET)).toBe(5n);
  });

  it("should decode multi-glyph strings correctly", () => {
    expect(decodeBigIntFromGlyphs("🙂😶", EMOJI_ALPHABET)).toBe(6n);
    expect(decodeBigIntFromGlyphs("😆😆", EMOJI_ALPHABET)).toBe(35n);
    expect(decodeBigIntFromGlyphs("🙂😶😶", EMOJI_ALPHABET)).toBe(36n);
    expect(decodeBigIntFromGlyphs("☝️👌", HAND_ALPHABET)).toBe(6n);
  });

  it("should decode large strings beyond MAX_SAFE_INTEGER correctly", () => {
    const huge = 123456789012345678901234567890n;
    expect(decodeBigIntFromGlyphs("4GFfc3", BASE62_ALPHABET)).toBe(BigInt(0xffffffff));
    expect(decodeBigIntFromGlyphs("lYGhA16ahyf", BASE62_ALPHABET)).toBe(18446744073709551615n);
    expect(decodeBigIntFromGlyphs(encodeBigIntWithGlyphs(huge, EMOJI_ALPHABET), EMOJI_ALPHABET)).toBe(huge);
  });

  it("should throw Error for invalid characters", () => {
    expect(() => decodeBigIntFromGlyphs("🙂❌", EMOJI_ALPHABET)).toThrow(Error);
    expect(() => decodeBigIntFromGlyphs("🙂❌", EMOJI_ALPHABET)).toThrow("Invalid character: ❌");
  });

  it("should support standard alphabets", () => {
    expect(decodeBigIntFromGlyphs("10", BASE62_ALPHABET)).toBe(62n);
  });
});
