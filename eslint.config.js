import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import prettier from 'eslint-plugin-prettier'
import prettierConfig from 'eslint-config-prettier'
import importPlugin from 'eslint-plugin-import'
import unusedImports from 'eslint-plugin-unused-imports'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import { createRequire } from 'module'

// Load custom rules
const require = createRequire(import.meta.url)
const customRules = require('./.eslint/rules/index.cjs')

export default tseslint.config(
  {
    ignores: [
      'dist',
      'node_modules',
      '.output',
      'coverage',
      '.cursor/**',
      'eslint.config.js',
      '.eslint/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  prettierConfig,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
      globals: globals.browser,
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      prettier,
      import: importPlugin,
      'unused-imports': unusedImports,
      'jsx-a11y': jsxA11y,
      custom: { rules: customRules },
    },
    rules: {
      // Prettier integration
      'prettier/prettier': 'error',

      // TypeScript - Updated based on RULES.md
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-explicit-any': 'error', // NEW: No any types
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'], // NEW: Prefer type over interface
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-misused-promises': [
        'error',
        { checksVoidReturn: { attributes: false } },
      ],

      // Unused imports
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
        },
      ],

      // Import ordering
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', ['parent', 'sibling'], 'index', 'type'],
          pathGroups: [
            {
              pattern: 'react',
              group: 'builtin',
              position: 'before',
            },
            {
              pattern: '@/**',
              group: 'internal',
            },
            {
              pattern: '*.css.ts',
              group: 'index',
              position: 'after',
            },
          ],
          pathGroupsExcludedImportTypes: ['react'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
      'import/no-default-export': 'error',

      // Console
      'no-console': ['warn', { allow: ['warn', 'error'] }],

      // React
      ...reactHooks.configs.recommended.rules,
      'react-hooks/exhaustive-deps': 'warn',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // Accessibility
      'jsx-a11y/anchor-is-valid': 'error',
      'jsx-a11y/click-events-have-key-events': 'warn',
      'jsx-a11y/no-static-element-interactions': 'warn',

      // NEW: File/Component Rules from RULES.md
      'max-lines': [
        'warn',
        {
          max: 250,
          skipBlankLines: true,
          skipComments: true,
        },
      ], // Components under 250 lines (excludes theme.css.ts, config files)

      // NEW: Code Quality Rules
      complexity: ['warn', 10], // Keep cyclomatic complexity low
      'max-depth': ['warn', 3], // Limit nesting depth
      'max-nested-callbacks': ['warn', 3], // Limit callback nesting

      // Custom rules from .cursor/RULES.md (enforced before commit)
      // Styling & File Standards
      'custom/no-inline-styles': 'error',
      'custom/no-hardcoded-colors': 'error',
      'custom/no-css-files': 'error',
      'custom/require-colocated-styles': 'warn',
      'custom/styles-import-last': 'warn',
      
      // Component Standards
      'custom/component-max-lines': ['warn', { max: 250 }],
      'custom/props-naming-convention': 'warn',
      'custom/no-forward-ref': 'warn',
      
      // File & Folder Standards
      'custom/file-naming-convention': 'warn',
      'custom/enforce-src-structure': 'error',
      
      // Routing Standards
      'custom/require-paths-constant': 'warn',
    },
  },
  {
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    ...tseslint.configs.disableTypeChecked,
    rules: {
      'import/no-default-export': 'off',
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
  {
    files: ['vite.config.ts', '*.config.ts', '*.config.js', 'src/styles/theme.css.ts'],
    rules: {
      'import/no-default-export': 'off',
      'max-lines': 'off', // Theme files can be longer
    },
  }
)
