import { describe, expect, it } from "vitest";
import {
  parsePactlVolume,
  parseWpctlVolume
} from "../../src/services/volume-logic";

describe("volume parsers", () => {
  it("parses wpctl output", () => {
    expect(parseWpctlVolume("Volume: 0.42")).toBe(42);
    expect(parseWpctlVolume("Volume: 1.24 [MUTED]")).toBe(100);
  });

  it("parses pactl output", () => {
    expect(parsePactlVolume("Volume: front-left: 26214 /  40% / -23.98 dB")).toBe(40);
  });

  it("returns null for unknown output", () => {
    expect(parseWpctlVolume("bad output")).toBeNull();
    expect(parsePactlVolume("no percent here")).toBeNull();
  });
});
