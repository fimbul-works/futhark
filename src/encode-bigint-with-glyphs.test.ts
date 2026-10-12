import { describe, expect, it } from "vitest";
import { BASE62_ALPHABET } from "./alphabets/base62.js";
import { encodeBigIntWithGlyphs } from "./encode-bigint-with-glyphs.js";

describe("encodeBigIntWithGlyphs", () => {
  const EMOJI_ALPHABET = "😶🙂🙁😐😉😆";
  const HAND_ALPHABET = "👌☝️✌️🤟🖖🖐";

  it("should encode 0n correctly", () => {
    expect(encodeBigIntWithGlyphs(0n, EMOJI_ALPHABET)).toBe("😶");
    expect(encodeBigIntWithGlyphs(0n, HAND_ALPHABET)).toBe("👌");
    expect(encodeBigIntWithGlyphs(0n, BASE62_ALPHABET)).toBe("0");
  });

  it("should encode small BigInt numbers correctly", () => {
    expect(encodeBigIntWithGlyphs(1n, EMOJI_ALPHABET)).toBe("🙂");
    expect(encodeBigIntWithGlyphs(5n, EMOJI_ALPHABET)).toBe("😆");
    expect(encodeBigIntWithGlyphs(1n, HAND_ALPHABET)).toBe("☝️");
    expect(encodeBigIntWithGlyphs(5n, HAND_ALPHABET)).toBe("🖐");
  });

  it("should encode multi-glyph BigInt numbers correctly", () => {
    expect(encodeBigIntWithGlyphs(6n, EMOJI_ALPHABET)).toBe("🙂😶");
    expect(encodeBigIntWithGlyphs(35n, EMOJI_ALPHABET)).toBe("😆😆");
    expect(encodeBigIntWithGlyphs(36n, EMOJI_ALPHABET)).toBe("🙂😶😶");
    expect(encodeBigIntWithGlyphs(6n, HAND_ALPHABET)).toBe("☝️👌");
  });

  it("should encode large BigInt values beyond MAX_SAFE_INTEGER correctly", () => {
    expect(encodeBigIntWithGlyphs(0xffffffffffffffffn, BASE62_ALPHABET)).toBe("lYGhA16ahyf");
    expect(encodeBigIntWithGlyphs(18446744073709551615n, BASE62_ALPHABET)).toBe("lYGhA16ahyf");
  });

  it("should throw Error for negative BigInt numbers", () => {
    expect(() => encodeBigIntWithGlyphs(-1n, EMOJI_ALPHABET)).toThrow(Error);
    expect(() => encodeBigIntWithGlyphs(-1n, EMOJI_ALPHABET)).toThrow("Negative numbers are not supported");
  });

  it("should support standard alphabets", () => {
    expect(encodeBigIntWithGlyphs(62n, BASE62_ALPHABET)).toBe("10");
  });
});
