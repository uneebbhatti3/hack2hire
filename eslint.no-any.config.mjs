// Used only by the pre-commit hook (.husky/pre-commit) to reject explicit
// `any`. Kept apart from eslint.config.mjs so that only this one rule can
// block a commit. Run over the whole project with: npm run lint:any
import tseslint from "typescript-eslint";

export default [
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "generated/**",
    ],
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: { parser: tseslint.parser },
    plugins: { "@typescript-eslint": tseslint.plugin },
    rules: { "@typescript-eslint/no-explicit-any": "error" },
  },
];
