# Custom ESLint Rules

This folder contains custom ESLint rules that enforce project-specific standards defined in `.cursor/RULES.md`.

## Available Rules

Total: **11 custom rules** organized by category

### Styling & File Standards

### 1. `no-inline-styles`

**Type:** Error  
**Category:** Best Practices

Disallows inline `style={{}}` attributes in JSX. Enforces using vanilla-extract classes or sprinkles instead.

```tsx
// ❌ Bad
<div style={{ display: 'flex' }} />

// ✅ Good
<div className={styles.container} />
<div className={sprinkles({ display: 'flex' })} />
```

### 2. `no-hardcoded-colors`

**Type:** Error  
**Category:** Best Practices

Disallows hardcoded color values (hex, rgb, rgba, hsl, hsla) in `.css.ts` files. Enforces using theme color tokens.

```typescript
// ❌ Bad
export const button = style({
  backgroundColor: '#3b82f6',
  color: 'rgb(255, 0, 0)',
})

// ✅ Good
import { vars } from '@/styles/theme.css'
export const button = style({
  backgroundColor: vars.color.primary[500],
  color: vars.color.error.main,
})
```

### 3. `require-paths-constant`

**Type:** Warning  
**Category:** Best Practices

Requires using the `PATHS` constant from `@/constants/paths` for route definitions instead of hardcoded strings.

```tsx
// ❌ Bad
<Link to="/about">About</Link>
<Route path="/profile" element={<Profile />} />

// ✅ Good
import { PATHS } from '@/constants/paths'
<Link to={PATHS.ABOUT}>About</Link>
<Route path={PATHS.PROFILE} element={<Profile />} />
```

### 4. `component-max-lines`

**Type:** Warning  
**Category:** Best Practices

Warns when component files exceed 250 lines. Suggests splitting into smaller components.

**Options:**

- `max` (default: 250) - Maximum lines allowed
- `skipComments` (default: true) - Whether to skip comment lines

### 5. `require-colocated-styles`

**Type:** Warning  
**Category:** Best Practices

Requires style files to be colocated in the same directory as the component. Flags imports from `src/styles/recipes/`.

```typescript
// ❌ Bad - importing from different directory
import * as styles from '../styles/Button.css'
import * as styles from '@/styles/recipes/button.css'

// ✅ Good - colocated
import * as styles from './Button.css'
```

### 6. `no-css-files`

**Type:** Error  
**Category:** Best Practices

Disallows `.css`, `.scss`, `.sass`, `.less` files. Enforces using only `.css.ts` files with vanilla-extract.

### 7. `styles-import-last`

**Type:** Warning  
**Category:** Best Practices

Enforces that style imports (`.css.ts`) must appear after all other imports.

```typescript
// ❌ Bad - style import not last
import * as styles from './Button.css'
import { useState } from 'react'

// ✅ Good - style import is last
import { useState } from 'react'
import * as styles from './Button.css'
```

### Component Standards

### 8. `props-naming-convention`

**Type:** Warning  
**Category:** Best Practices

Enforces that props types are named after the component (e.g., `ButtonProps`, `DialogProps`).

```typescript
// ❌ Bad - in Button.tsx
type Props = { label: string }
type ButtonProperties = { label: string }

// ✅ Good - in Button.tsx
type ButtonProps = { label: string }
```

### 9. `no-forward-ref`

**Type:** Warning  
**Category:** Best Practices

Disallows `forwardRef` in React 19. Use `ref` as a regular prop instead.

```typescript
// ❌ Bad - Legacy React pattern
import { forwardRef } from 'react'
export const Button = forwardRef((props, ref) => { ... })

// ✅ Good - React 19 pattern
type ButtonProps = {
  label: string
  ref?: React.Ref<HTMLButtonElement>
}
export const Button = ({ label, ref }: ButtonProps) => { ... }
```

### File & Folder Standards

### 10. `file-naming-convention`

**Type:** Warning  
**Category:** Best Practices

Enforces file naming conventions:

- **Components**: PascalCase (`Button.tsx`, `UserProfile.tsx`)
- **Hooks**: camelCase with `use` prefix (`useAuth.ts`, `useDebounce.ts`)
- **Utils**: camelCase (`formatDate.ts`, `validators.ts`)
- **Pages**: PascalCase with `.page.tsx` suffix (`Home.page.tsx`)

### 11. `enforce-src-structure`

**Type:** Error  
**Category:** Best Practices

Enforces that only `main.tsx`, `App.tsx`, and `App.css.ts` are allowed in `src/` root. All other files must be in subdirectories.

```
src/
├── main.tsx          ✅ Allowed
├── App.tsx           ✅ Allowed
├── App.css.ts        ✅ Allowed
├── utils.ts          ❌ Error - move to src/utils/
└── Button.tsx        ❌ Error - move to src/components/
```

### Routing Standards

### 12. `require-paths-constant` (documented above as #3)

## Usage

These rules are automatically loaded in `eslint.config.js`:

```javascript
import customRules from './.eslint/rules/index.cjs'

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

## Adding New Rules

1. Create a new file in `.eslint/rules/` (e.g., `my-rule.cjs`)
2. Export a rule object with `meta` and `create` properties
3. Add the rule to `index.cjs`
4. Enable the rule in `eslint.config.js`
5. Document it in this README

## Testing Rules

Run ESLint to test your custom rules:

```bash
# Check all files
bun run lint

# Check specific file
bun run lint src/components/ui/Button.tsx

# Auto-fix where possible
bun run lint:fix
```

## Rule Structure

Each rule file follows this structure:

```javascript
module.exports = {
  meta: {
    type: 'problem' | 'suggestion' | 'layout',
    docs: {
      description: 'Rule description',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      messageId: 'Error message with {{placeholders}}',
    },
    schema: [], // Options schema
  },

  create(context) {
    return {
      // AST node visitors
      JSXAttribute(node) {
        // Check and report violations
        context.report({
          node,
          messageId: 'messageId',
          data: { placeholder: 'value' },
        })
      },
    }
  },
}
```

## Resources

- [ESLint Custom Rules Documentation](https://eslint.org/docs/latest/extend/custom-rules)
- [AST Explorer](https://astexplorer.net/) - Visualize AST structure
- [ESTree Spec](https://github.com/estree/estree) - JavaScript AST specification
