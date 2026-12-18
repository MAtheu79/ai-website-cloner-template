import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored Remotion agent skills (reference assets, not app code):
    ".claude/skills/remotion-*/**",
    // Vendored third-party bundles shipped with skills (minified, not app code):
    ".claude/skills/*/scripts/vendor/**",
  ]),
]);

export default eslintConfig;
