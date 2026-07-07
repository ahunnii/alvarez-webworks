/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
  /* Emit a self-contained server bundle (.next/standalone) so the
     Docker runtime stage ships only what it needs — no node_modules
     copy. Local `pnpm dev`/`pnpm build` behavior is unchanged. */
  output: "standalone",
};

export default config;
