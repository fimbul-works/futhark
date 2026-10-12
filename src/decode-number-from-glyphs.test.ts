import { describe, expect, it } from "vitest";
import { BASE62_ALPHABET } from "./alphabets/base62.js";
import { decodeNumberFromGlyphs } from "./decode-number-from-glyphs.js";

describe("decodeNumberFromGlyphs", () => {
  const EMOJI_ALPHABET = "😶🙂🙁😐😉😆";
  const HAND_ALPHABET = "👌☝️✌️🤟🖖🖐";

  it("should decode single glyphs correctly", () => {
    expect(decodeNumberFromGlyphs("😶", EMOJI_ALPHABET)).toBe(0);
    expect(decodeNumberFromGlyphs("🙂", EMOJI_ALPHABET)).toBe(1);
    expect(decodeNumberFromGlyphs("😆", EMOJI_ALPHABET)).toBe(5);
    expect(decodeNumberFromGlyphs("👌", HAND_ALPHABET)).toBe(0);
    expect(decodeNumberFromGlyphs("🖐", HAND_ALPHABET)).toBe(5);
  });

  it("should decode multi-glyph strings correctly", () => {
    expect(decodeNumberFromGlyphs("🙂😶", EMOJI_ALPHABET)).toBe(6);
    expect(decodeNumberFromGlyphs("😆😆", EMOJI_ALPHABET)).toBe(35);
    expect(decodeNumberFromGlyphs("🙂😶😶", EMOJI_ALPHABET)).toBe(36);
    expect(decodeNumberFromGlyphs("☝️👌", HAND_ALPHABET)).toBe(6);
  });

  it("should decode large strings correctly", () => {
    expect(decodeNumberFromGlyphs("4GFfc3", BASE62_ALPHABET)).toBe(0xffffffff);
  });

  it("should throw Error for invalid characters", () => {
    expect(() => decodeNumberFromGlyphs("🙂❌", EMOJI_ALPHABET)).toThrow(Error);
    expect(() => decodeNumberFromGlyphs("🙂❌", EMOJI_ALPHABET)).toThrow("Invalid character: ❌");
  });

  it("should support standard alphabets", () => {
    expect(decodeNumberFromGlyphs("10", BASE62_ALPHABET)).toBe(62);
  });
});
