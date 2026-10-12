import fs from "node:fs";
import path from "node:path";
import { defineConfig, type UserConfig } from "tsdown";

const alphabetFiles = fs
  .readdirSync("./src/alphabets")
  .filter((f: string) => !f.includes("index.ts") && !f.includes(".test.ts"));

const commonConfig: UserConfig = {
  platform: "neutral",
  format: ["esm"],
  target: "es2022",
  dts: true,
  treeshake: true,
  outDir: "bundles",
  inputOptions: {
    experimental: {
      attachDebugInfo: "none",
    },
  },
};

export default defineConfig([
  {
    entry: {
      bundle: "src/index.ts",
    },
    ...commonConfig,
  },
  {
    entry: {
      buffers: "src/buffers/index.ts",
    },
    ...commonConfig,
  },
  ...alphabetFiles.map((f: string) => ({
    entry: {
      [path.basename(f, ".ts")]: `src/alphabets/${f}`,
    },
    ...commonConfig,
  })),
]);
