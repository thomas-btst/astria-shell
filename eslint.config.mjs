import js from "@eslint/js"
import tseslint from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"
import prettierRecommended from "eslint-plugin-prettier/recommended"
import "path"

export default defineConfig(
    globalIgnores(["@girs/**"]),
    js.configs.recommended,
    {
        files: ["**/*.{ts,tsx}"],
        extends: [tseslint.configs.strictTypeChecked],
        languageOptions: {
            parserOptions: {
                project: ["./tsconfig.json"],
                tsconfigRootDir: import.meta.dirname,
            },
        },
    },
    prettierRecommended,
    {
        files: ["**/*.{ts,tsx}"],
        rules: {
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    varsIgnorePattern: "^_",
                    argsIgnorePattern: "^_",
                    ignoreRestSiblings: true,
                },
            ],
            "@typescript-eslint/use-unknown-in-catch-callback-variable": "off",
            "@typescript-eslint/no-namespace": "off",
        },
    },
    {
        rules: {
            "prettier/prettier": [
                "error",
                {
                    singleQuote: false,
                    trailingComma: "all",
                    tabWidth: 4,
                    semi: false,
                    printWidth: 120,
                },
            ],
        },
    },
)
