import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["eslint", "typescript", "unicorn", "import", "jsdoc", "vitest", "oxc"],

  options: {
    typeAware: true,
    typeCheck: true, // в редакторе можно отключить для быстрого фидбека, в CI оставить
  },

  jsPlugins: [{ name: "functional", specifier: "@chubbyts/chubbyts-oxlint/functional-plugin.js" }],

  rules: {
    // --- чистота функций ---
    "no-param-reassign": "error",
    "prefer-object-spread": "error",

    // --- импорты ---
    "import/extensions": "error",
    "import/no-cycle": "error",
    "import/no-self-import": "error",
    "import/no-default-export": "error",
    "import/no-duplicates": "error",
    "import/no-mutable-exports": "error",
    // если oxlint 1.98 не поддерживает import/no-unresolved — оставь закомментированным
    "import/no-unresolved": "error",
    "import/no-absolute-path": "error",

    // --- JSDoc ---
    "jsdoc/no-defaults": "error",
    "jsdoc/require-param-type": "error",
    "jsdoc/require-param-description": "error",
    "jsdoc/require-param-name": "error",
    "jsdoc/require-returns-type": "error",
    "jsdoc/require-returns-description": "error",
    "jsdoc/require-throws-type": "error",
    "jsdoc/require-throws-description": "error",
    "jsdoc/check-property-names": "error",
    "jsdoc/require-param": "error",
    "jsdoc/require-returns": "error",

    // --- общее качество ---
    "no-console": "warn",
    "no-debugger": "error",
    "no-alert": "error",
    "no-var": "error",
    "prefer-const": "error",
    eqeqeq: ["error", "always"],
    yoda: "error",
    "no-shadow": "warn",
    "no-use-before-define": ["warn", { functions: false, classes: false }],
    "no-empty": "warn",
    "no-else-return": "warn",
    "prefer-template": "warn",
    "object-shorthand": "warn",
    "prefer-destructuring": ["warn", { object: true, array: false }],

    // --- unicorn (vanilla DOM + функциональный стиль) ---
    "unicorn/prefer-modern-dom-apis": "error",
    "unicorn/prefer-includes": "error",
    "unicorn/prefer-string-replace-all": "error",
    "unicorn/prefer-optional-catch-binding": "warn",
    "unicorn/prefer-logical-operator-over-ternary": "warn",
    "unicorn/prefer-number-properties": "error",
    "unicorn/prefer-spread": "warn",
    "unicorn/no-array-for-each": "warn",

    // --- запрет прямого localStorage вне storage-слоя ---
    "no-restricted-globals": [
      "error",
      {
        name: "localStorage",
        message: "используй storage-адаптер (src/storage)",
      },
    ],
  },

  overrides: [
    // ---------- graphics: чистые функции движка, без мутаций ----------
    {
      files: ["src/graphics/**/*.js"],
      rules: {
        "functional/no-let": "error",
        "functional/no-classes": "error",
        "functional/immutable-data": "warn",
        "typescript/prefer-readonly-parameter-types": "warn",
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              { group: ["**/ui/**", "@/ui/**"], message: "graphics не импортирует ui" },
              { group: ["**/state/**", "@/state/**"], message: "graphics не импортирует state" },
              {
                group: ["**/storage/**", "@/storage/**"],
                message: "graphics не импортирует storage",
              },
            ],
          },
        ],
      },
    },

    // ---------- state: in-memory observable store ----------
    {
      files: ["src/state/**/*.js"],
      rules: {
        "functional/no-classes": "error",
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              { group: ["**/ui/**", "@/ui/**"], message: "state не импортирует ui" },
              {
                group: ["**/storage/**", "@/storage/**"],
                message: "state не импортирует storage (связка в app.js)",
              },
            ],
          },
        ],
      },
    },

    // ---------- storage: адаптер персистентности ----------
    {
      files: ["src/storage/**/*.js"],
      rules: {
        "functional/no-classes": "error",
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              { group: ["**/ui/**", "@/ui/**"], message: "storage не импортирует ui" },
              {
                group: ["**/graphics/**", "@/graphics/**"],
                message: "storage не импортирует graphics",
              },
              { group: ["**/state/**", "@/state/**"], message: "storage не импортирует state" },
            ],
          },
        ],
        // единственный слой, которому можно localStorage
        "no-restricted-globals": "off",
      },
    },

    // ---------- ui: DOM, события, рендер ----------
    {
      files: ["src/ui/**/*.js"],
      rules: {
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: ["**/storage/**", "@/storage/**"],
                message: "ui не импортирует storage напрямую (через state)",
              },
            ],
          },
        ],
      },
    },

    // ---------- тесты ----------
    {
      files: ["**/*.test.js", "**/*.spec.js"],
      rules: {
        "vitest/expect-expect": "error",
        "vitest/no-focused-tests": "error",
        "vitest/no-commented-out-tests": "error",
      },
    },
  ],
});
