# Custom ESLint Rules Summary

## Overview

Created **7 custom ESLint rules** based on `.cursor/RULES.md` to enforce project standards **before commit**.

## Rules Created

### 1. ✅ `no-inline-styles` (Error)

**File:** `.eslint/rules/no-inline-styles.cjs`  
**Enforces:** No `style={{}}` in JSX

```tsx
// ❌ Blocked
<div style={{ display: 'flex' }} />

// ✅ Allowed
<div className={styles.container} />
```

### 2. ✅ `no-hardcoded-colors` (Error)

**File:** `.eslint/rules/no-hardcoded-colors.cjs`  
**Enforces:** Use `vars.color.*` instead of hex/rgb/rgba/hsl

```typescript
// ❌ Blocked
backgroundColor: '#3b82f6'
color: 'rgb(255, 0, 0)'

// ✅ Allowed
backgroundColor: vars.color.primary[500]
```

### 3. ✅ `require-paths-constant` (Warning)

**File:** `.eslint/rules/require-paths-constant.cjs`  
**Enforces:** Use `PATHS` constant for routes

```tsx
// ❌ Warning
<Link to="/about" />
<Route path="/profile" />

// ✅ Allowed
<Link to={PATHS.ABOUT} />
<Route path={PATHS.PROFILE} />
```

### 4. ✅ `component-max-lines` (Warning)

**File:** `.eslint/rules/component-max-lines.cjs`  
**Enforces:** Components < 250 lines

**Warns when:** Component file exceeds 250 lines  
**Suggests:** Split into smaller components

### 5. ✅ `require-colocated-styles` (Warning)

**File:** `.eslint/rules/require-colocated-styles.cjs`  
**Enforces:** Styles in same directory as component

```typescript
// ❌ Warning
import * as styles from '../styles/Button.css'
import * as styles from '@/styles/recipes/button.css'

// ✅ Allowed
import * as styles from './Button.css'
```

### 6. ✅ `no-css-files` (Error)

**File:** `.eslint/rules/no-css-files.cjs`  
**Enforces:** Only `.css.ts` files allowed

**Blocks:** `.css`, `.scss`, `.sass`, `.less` files  
**Requires:** `.css.ts` with vanilla-extract

### 8. ✅ `file-naming-convention` (Warning)

**File:** `.eslint/rules/file-naming-convention.cjs`  
**Enforces:** Proper naming conventions

- **Components:** PascalCase (`Button.tsx`, `Dialog.tsx`)
- **Hooks:** camelCase with `use` prefix (`useAuth.ts`, `useLocalStorage.ts`)
- **Utils:** camelCase (`formatDate.ts`, `apiClient.ts`)

## Integration

### ESLint Config (`eslint.config.js`)

```javascript
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const customRules = require('./.eslint/rules/index.cjs')

export default [
  {
    plugins: {
      custom: { rules: customRules },
    },
    rules: {
      'custom/no-inline-styles': 'error',
      'custom/no-hardcoded-colors': 'error',
      'custom/require-paths-constant': 'warn',
      'custom/component-max-lines': ['warn', { max: 250 }],
      'custom/require-colocated-styles': 'warn',
      'custom/no-css-files': 'error',
      'custom/file-naming-convention': 'warn',
    },
  },
]
```

## Coverage from RULES.md

### ✅ Covered by Custom Rules (7 rules active)

1. ✅ No inline styles
2. ✅ No hardcoded colors
3. ✅ Use PATHS constant
4. ✅ Component max lines (250)
5. ✅ Colocated styles
6. ✅ No .css/.scss files
7. ✅ File naming conventions

### ✅ Covered by Existing ESLint Plugins

- ✅ No default exports (`import/no-default-export`)
- ✅ Import order (`import/order`)
- ✅ TypeScript strict mode (`typescript-eslint`)
- ✅ React hooks rules (`react-hooks`)
- ✅ Accessibility (`jsx-a11y`)
- ✅ Unused imports (`unused-imports`)
- ✅ Code formatting (`prettier`)

### ⚠️ Requires Manual/Script Validation

9. ⚠️ Folder structure (lowercase kebab-case) - `.cursor/validate-rules.js`
10. ⚠️ Extractable components detection - `.cursor/scripts/check-extractable-components.js`
11. ⚠️ Theme token usage for fonts/radii - `.cursor/validate-rules.js`

## Pre-commit Flow

```bash
git commit
  ↓
1. lint-staged (ESLint + Prettier)
   ├─ Standard ESLint rules
   ├─ Custom rules (7 new rules)
   └─ Auto-fix where possible
  ↓
2. Custom validation (.cursor/validate-rules.js)
   ├─ Folder structure
   ├─ Theme token usage
   └─ Additional checks
  ↓
3. ✅ Commit succeeds OR ❌ Blocked with errors
```

## Usage

### Run Linting

```bash
# Check all files
bun run lint

# Check specific file
bun run lint src/components/ui/Button.tsx

# Auto-fix
bun run lint:fix
```

### Test Custom Rules

```bash
# Test a specific rule
bun run lint --rule 'custom/no-inline-styles: error' src/

# See all custom rule violations
bun run lint | grep 'custom/'
```

## File Structure

```
.eslint/
├── rules/
│   ├── no-inline-styles.cjs           # 38 lines
│   ├── no-hardcoded-colors.cjs        # 68 lines
│   ├── require-paths-constant.cjs     # 94 lines
│   ├── component-max-lines.cjs        # 62 lines
│   ├── require-colocated-styles.cjs   # 73 lines
│   ├── no-css-files.cjs               # 42 lines
│   ├── file-naming-convention.cjs     # 114 lines
│   ├── index.cjs                      # 11 lines (exports all)
│   └── README.md                      # Full documentation
└── CUSTOM_RULES_SUMMARY.md            # This file
```

**Total:** ~500 lines of custom ESLint rules

## Benefits

✅ **Catch errors before commit** - No more manual code review for standards  
✅ **Consistent codebase** - Everyone follows the same rules  
✅ **Auto-fixable** - Many rules can be auto-fixed with `--fix`  
✅ **Modular** - Each rule in separate file for easy maintenance  
✅ **Well-documented** - README explains each rule with examples  
✅ **Type-safe** - Enforces vanilla-extract and theme token usage

## Next Steps

1. ✅ Custom rules created and integrated
2. ✅ ESLint config updated
3. ⏭️ Test on real codebase: `bun run lint`
4. ⏭️ Fix any violations: `bun run lint:fix`
5. ⏭️ Commit and verify pre-commit hook works

## Maintenance

### Adding New Rules

1. Create new file in `.eslint/rules/` (e.g., `my-rule.cjs`)
2. Export rule with `meta` and `create` properties
3. Add to `.eslint/rules/index.cjs`
4. Enable in `eslint.config.js`
5. Document in `.eslint/rules/README.md`

### Disabling Rules

```javascript
// In eslint.config.js
rules: {
  'custom/rule-name': 'off', // Disable completely
  'custom/rule-name': 'warn', // Change to warning
}
```

### Per-file Overrides

```javascript
// In eslint.config.js
{
  files: ['src/pages/**/*.tsx'],
  rules: {
    'custom/component-max-lines': 'off', // Allow longer page files
  },
}
```

## Status

✅ **7 custom rules created (1 disabled)**  
✅ **Integrated into ESLint config**  
✅ **Documented with examples**  
✅ **Ready for use**

**Active Rules:** 7 enabled, 1 disabled (`props-naming-convention`)

Run `bun run lint` to test!
