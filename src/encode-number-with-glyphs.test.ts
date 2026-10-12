import { describe, expect, it } from "vitest";
import { BASE62_ALPHABET } from "./alphabets/base62.js";
import { encodeNumberWithGlyphs } from "./encode-number-with-glyphs.js";

describe("encodeNumberWithGlyphs", () => {
  const EMOJI_ALPHABET = "😶🙂🙁😐😉😆";
  const HAND_ALPHABET = "👌☝️✌️🤟🖖🖐";

  it("should encode 0 correctly", () => {
    expect(encodeNumberWithGlyphs(0, EMOJI_ALPHABET)).toBe("😶");
    expect(encodeNumberWithGlyphs(0, HAND_ALPHABET)).toBe("👌");
    expect(encodeNumberWithGlyphs(0, BASE62_ALPHABET)).toBe("0");
  });

  it("should encode small numbers correctly", () => {
    expect(encodeNumberWithGlyphs(1, EMOJI_ALPHABET)).toBe("🙂");
    expect(encodeNumberWithGlyphs(5, EMOJI_ALPHABET)).toBe("😆");
    expect(encodeNumberWithGlyphs(1, HAND_ALPHABET)).toBe("☝️");
    expect(encodeNumberWithGlyphs(5, HAND_ALPHABET)).toBe("🖐");
  });

  it("should encode multi-digit numbers correctly", () => {
    expect(encodeNumberWithGlyphs(6, EMOJI_ALPHABET)).toBe("🙂😶");
    expect(encodeNumberWithGlyphs(35, EMOJI_ALPHABET)).toBe("😆😆");
    expect(encodeNumberWithGlyphs(36, EMOJI_ALPHABET)).toBe("🙂😶😶");
    expect(encodeNumberWithGlyphs(6, HAND_ALPHABET)).toBe("☝️👌");
  });

  it("should encode large numbers correctly", () => {
    expect(encodeNumberWithGlyphs(0xffffffff, BASE62_ALPHABET)).toBe("4GFfc3");
  });

  it("should throw Error for negative numbers", () => {
    expect(() => encodeNumberWithGlyphs(-1, EMOJI_ALPHABET)).toThrow(Error);
    expect(() => encodeNumberWithGlyphs(-1, EMOJI_ALPHABET)).toThrow("Negative numbers are not supported");
  });

  it("should support standard alphabets", () => {
    expect(encodeNumberWithGlyphs(62, BASE62_ALPHABET)).toBe("10");
  });
});
