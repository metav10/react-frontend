# AI Assistant Guide - Merlin Dev Frontend

**Purpose**: Quick reference for AI assistants working with this codebase  
**Primary Rules Source**: `.cursor/RULES.md` (READ THIS FIRST)  
**Custom ESLint Rules**: `.eslint/CUSTOM_RULES_SUMMARY.md`  
**Validation Scripts**: `.cursor/prompts/*.md`

---

## Quick Context

**Project Type**: React 19 + TypeScript (strict) + Vanilla Extract + Base UI + Lucide Icons  
**Build Tool**: Vite  
**Package Manager**: Bun  
**Routing**: React Router 7  
**Icons**: Lucide React (tree-shakeable, modern)
**Styling**: Vanilla Extract (NO Tailwind, NO .css files)

**Key Philosophy**: Enforced architectural patterns + AI-powered validation + Pre-commit automation + Centralized external components

**Important**: All external UI components and icons are imported from `@/lib/external-components` for easy library swapping

---

## Technology Flexibility

**IMPORTANT**: This project's value is in its **structure and patterns**, not specific libraries. Technologies can be swapped while preserving architectural rules.

### Centralized External Components Pattern

**IMPORTANT**: This project uses a centralized import system for external libraries.

**File**: `src/lib/external-components.ts`

**Purpose**: Single source of truth for all external UI components and libraries

**Usage**:

```typescript
// ❌ DON'T import directly from packages
import { Link } from 'react-router-dom'
import * as Dialog from '@base-ui-components/react/Dialog'

// ✅ DO import from centralized file
import { Link, DialogRoot, DialogBackdrop } from '@/lib/external-components'
```

**Benefits**:

- Easy library replacement (edit one file to swap libraries)
- Consistent APIs across codebase
- Better tree-shaking and bundle optimization
- Clear dependency management

### When User Requests Technology Changes

If user wants to replace tech stack (e.g., Vanilla Extract → Tailwind, Base UI → Material-UI):

#### CRITICAL: Always Verify Library Documentation First

**BEFORE making any changes, you MUST:**

1. **Research the target library's official documentation**
   - Search for: "[Library Name] official documentation [current year]"
   - Read the "Getting Started" and "API Reference" sections
   - Find specific component documentation (e.g., "Base UI Dialog documentation")
   - Look for migration guides if available

2. **Verify actual package exports**

   ```bash
   # Check runtime exports
   node -e "const pkg = require('package-name'); console.log(Object.keys(pkg))"

   # Check TypeScript definitions
   cat node_modules/package-name/dist/index.d.ts
   cat node_modules/package-name/[component]/index.d.ts
   ```

3. **Test import patterns in isolation**
   - Create a test file to verify imports work
   - Check namespace vs named exports (e.g., `Dialog.Root` vs `DialogRoot`)
   - Verify type-only vs runtime exports
   - Test with TypeScript's `verbatimModuleSyntax` if enabled

4. **Document API differences**
   - Prop name changes (e.g., `open` vs `isOpen`, `children` vs `content`)
   - Structural changes (e.g., `Dialog.Root` vs `Dialog`, `Dialog.Popup` vs `DialogContent`)
   - New required props or removed props
   - Behavior changes (modal behavior, animation API, event handlers)
   - Component composition differences (e.g., `Portal` requirements)

#### Migration Process

1. **Read these files first**:
   - `README.md` - Understand patterns and principles
   - `AI_README.md` - Understand structure
   - `.cursor/RULES.md` - Understand architectural rules
   - `src/lib/external-components.ts` - Current external dependencies

2. **Preserve these patterns** (technology-agnostic):
   - Folder structure (ui/common/features/layouts)
   - File naming conventions (PascalCase, kebab-case)
   - Colocated styles approach
   - No default exports
   - Import order (React → External → Internal → Relative → Styles)
   - Component extraction rules (>15 lines, duplicates)
   - PATHS constant for routes
   - Centralized external components pattern
   - Pre-commit validation approach

3. **Update these files**:
   - `src/lib/external-components.ts` - Update exports to new library (VERIFY IMPORTS WORK!)
   - `src/components/ui/*` - Update wrapper components to match new API
   - `package.json` - Update dependencies
   - `README.md` - Tech stack section, examples, and add migration notes
   - `AI_README.md` - Patterns, templates, and migration lessons learned
   - `.cursor/RULES.md` - Technology-specific rules
   - `.eslint/CUSTOM_RULES_SUMMARY.md` - If rules change
   - Custom ESLint rules in `.eslint/rules/` - If needed

4. **Validation checklist**:
   - [ ] Run `bun run lint` - No linting errors
   - [ ] Run `bun run type-check` - No TypeScript errors
   - [ ] Run `bun run build` - Production build succeeds
   - [ ] Run `bun run dev` - Development server starts (watch terminal for TypeScript errors)
   - [ ] **Run `bun run cursor:fix` in a loop until clean**
     - This command runs `cursor:validate:fix` twice automatically
     - Check results after each run
     - If errors still found, run `cursor:fix` again
     - Repeat until "No errors found"
     - **Critical**: AI fixes can introduce new issues - loop until validation is completely clean
   - [ ] Manual testing - All interactive features work
   - [ ] Accessibility testing - Keyboard navigation, screen readers
   - [ ] Edge case testing - Rapid interactions, nested components

5. **Provide migration guide** for existing components

#### Real-World Example: Base UI Dialog Migration

**What we assumed (WRONG):**

```typescript
// ❌ This doesn't work - Base UI exports differently than Radix UI
import { Dialog, DialogBackdrop, DialogClose } from '@base-ui/react/dialog'
```

**What we discovered by checking documentation:**

```typescript
// ✅ Base UI exports Dialog as a namespace
import { Dialog } from '@base-ui/react/dialog'
// Components: Dialog.Root, Dialog.Backdrop, Dialog.Popup, Dialog.Portal, etc.

// ✅ Correct implementation in external-components.ts
import { Dialog } from '@base-ui/react/dialog'
export const DialogRoot = Dialog.Root
export const DialogBackdrop = Dialog.Backdrop
export const DialogPopup = Dialog.Popup
export const DialogPortal = Dialog.Portal
// etc.
```

**Key lessons:**

- Never assume new library has same API as old library
- Always check official documentation BEFORE coding
- Verify TypeScript type exports vs runtime exports
- Test imports work before implementing across codebase
- Document differences for future reference

**Example prompt structure user may provide:**

```
Replace [Technology X] with [Technology Y] while:
- Preserving folder structure
- Maintaining naming conventions
- Keeping validation system
- Updating documentation

IMPORTANT: Research [Technology Y] documentation first and verify all imports work!
```

---

## File Structure Rules (Strict)

### Component Categories Decision Tree

```
Is it a UI primitive (Button, Input, Dialog)?
  YES → components/ui/[component-name]/

Is it a layout component (Navigation, Header, Footer)?
  YES → components/layouts/[component-name]/

Is it used in 2+ pages?
  YES → components/common/[component-name]/

Is it domain/feature-specific (UserProfile, ProductCard)?
  YES → components/features/[component-name]/

Is it page-specific?
  YES → pages/[page-name]/[section-name]/
```

### Naming Conventions Lookup

| Type           | Convention            | Example                             |
| -------------- | --------------------- | ----------------------------------- |
| Component file | PascalCase.tsx        | `Button.tsx`, `UserProfile.tsx`     |
| Page file      | PascalCase.page.tsx   | `Home.page.tsx`, `About.page.tsx`   |
| Style file     | ComponentName.css.ts  | `Button.css.ts`, `Home.page.css.ts` |
| Hook file      | useCamelCase.ts       | `useAuth.ts`, `useLocalStorage.ts`  |
| Util file      | camelCase.ts          | `formatDate.ts`, `apiClient.ts`     |
| Folder         | lowercase-kebab-case/ | `demo-buttons/`, `user-profile/`    |
| Constant       | SCREAMING_SNAKE_CASE  | `API_BASE_URL`, `MAX_RETRIES`       |
| Type/Interface | PascalCase            | `User`, `ButtonProps`               |

### Folder Structure Template

```
src/
├── components/
│   ├── ui/                    # UI primitives only
│   ├── common/                # Shared across 2+ pages
│   ├── features/              # Domain-specific components
│   └── layouts/               # Layout components (nav, header, footer)
├── pages/
│   └── [page-name]/           # lowercase-kebab-case
│       ├── [Page].page.tsx                # PascalCase.tsx
│       ├── [Page].page.css.ts             # Colocated styles
│       ├── [section-name]/           # Page sections
│       │   ├── [SectionName].tsx     # PascalCase.tsx
│       │   └── [SectionName].css.ts
│       ├── [section]/                # Flat structure (no sections/ wrapper)
│       │   ├── [Section].tsx
│       │   ├── [Section].css.ts
│       │   └── index.ts
│       └── index.ts
├── hooks/                     # Reusable hooks only
├── constants/                 # Global constants (PATHS required)
├── lib/                       # Utilities, helpers
├── styles/                    # Global styles ONLY
│   ├── theme.css.ts           # Design tokens (source of truth)
│   ├── colors.ts              # Type-safe palette
│   ├── sprinkles.css.ts       # Utility system
│   └── global.css.ts          # Global CSS reset
└── types/                     # TypeScript definitions
```

---

## Critical Rules (Auto-Enforced)

### Import Order (ESLint: strict)

```typescript
// 1. React
import { useState, useEffect } from 'react'

// 2. External libraries
import { useQuery } from '@tanstack/react-query'

// 3. Internal (@/ aliases)
import { Button } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'

// 4. Relative imports
import { helper } from './utils'

// 5. Styles (ALWAYS LAST)
import * as styles from './Component.css'
```

### Export Rules (ESLint: error)

```typescript
// ✅ REQUIRED: Named exports
export const Button = () => { ... }
export type { ButtonProps }

// ❌ BLOCKED: Default exports
export default Button  // ESLint error
```

### Style File Requirements

```typescript
// ✅ REQUIRED: .css.ts extension
import * as styles from './Button.css'

// ❌ BLOCKED: .css, .scss, .sass, .less
import './Button.css' // ESLint error
```

### Theme Token Requirements (ESLint: error)

```typescript
// ✅ REQUIRED: Use theme tokens
import { vars } from '@/styles/theme.css'

export const button = style({
  backgroundColor: vars.color.primary[500], // ✅ Color token
  fontSize: vars.fontSize.button, // ✅ Typography token
  borderRadius: vars.borderRadius.md, // ✅ Border radius token
  zIndex: vars.zIndex.dropdown, // ✅ Z-index token
  padding: '16px', // ✅ Hardcoded spacing OK
})

// ❌ BLOCKED: Hardcoded values
export const button = style({
  backgroundColor: '#3b82f6', // ESLint error
  fontSize: '16px', // ESLint error
  borderRadius: '6px', // ESLint error
  zIndex: 999, // Use vars.zIndex.*
})
```

### Inline Styles (ESLint: error)

```typescript
// ❌ BLOCKED: Inline styles
<div style={{ display: 'flex' }}>  // ESLint error

// ✅ ALLOWED: Sprinkles
import { sprinkles } from '@/styles/sprinkles.css'
<div className={sprinkles({ display: 'flex' })}>

// ✅ ALLOWED: CSS file
import * as styles from './Component.css'
<div className={styles.container}>
```

### Constants Placement (ESLint: warn)

```typescript
// ❌ WRONG: Inside component (re-created every render)
export const MyPage = () => {
  const features = ['Feature 1', 'Feature 2']  // Warn
  return <FeatureList features={features} />
}

// ✅ CORRECT: Outside component
const FEATURES = ['Feature 1', 'Feature 2']

export const MyPage = () => {
  return <FeatureList features={FEATURES} />
}

// ✅ BEST: Separate file for large constants (>5 items)
// features.constants.ts
export const HOME_FEATURES = [...]
```

### PATHS Constant (ESLint: warn)

```typescript
// ❌ WRONG: Hardcoded paths and direct imports
import { Link } from 'react-router-dom'
<Link to="/about">About</Link>           // Warn
<Route path="/about" />                  // Warn
navigate('/about')                       // Warn

// ✅ CORRECT: Use PATHS constant and centralized imports
import { PATHS } from '@/constants/paths'
import { Link } from '@/lib/external-components'

<Link to={PATHS.ABOUT}>About</Link>
<Route path={PATHS.ABOUT} />
navigate(PATHS.ABOUT)
```

---

## Component Extraction Rules

### When to Extract (Triggers)

Extract JSX block if ANY of these are true:

1. Block > 15 lines of JSX
2. Has clear semantic meaning (nav, header, card, list)
3. Contains state, effects, or business logic
4. Could be reused or tested independently
5. Represents logical unit with dedicated class names

### Extraction Patterns

```typescript
// ❌ VIOLATION: Feature list inline (should extract)
<div className={styles.featureList}>
  <p className={styles.featureText}>
    ✅ Feature 1<br />
    ✅ Feature 2<br />
    ✅ Feature 3<br />
    ✅ Feature 4
  </p>
</div>

// ✅ CORRECT: Extracted component
<FeatureList features={FEATURES} />
```

### Duplicate Component Detection

```typescript
// 🚨 VIOLATION: Same component in multiple pages
src / pages / home / feature - list / FeatureList.tsx // Duplicate
src / pages / about / feature - list / FeatureList.tsx // Duplicate

// ✅ CORRECT: Single shared component
src / components / common / feature - list / FeatureList.tsx
// Both pages import from @/components/common
```

**Detection Rule**: If identical/similar component exists in 2+ pages → move to `components/common/`

---

## Styling Patterns

### Vanilla Extract Import

```typescript
// ✅ REQUIRED: Named import as 'styles'
import * as styles from './Component.css'

// ❌ AVOID: Other patterns
import styles from './Component.css' // Default import
import { button } from './Component.css' // Direct import
```

### Recipe Pattern (Components with Variants)

```typescript
// Component.css.ts
import { recipe } from '@vanilla-extract/recipes'
import { vars } from '@/styles/theme.css'

export const button = recipe({
  base: {
    padding: '12px 24px',
    borderRadius: vars.borderRadius.md,
    fontSize: vars.fontSize.button,
    cursor: 'pointer',
  },
  variants: {
    variant: {
      primary: {
        backgroundColor: vars.color.primary[500],
        color: vars.color.text.inverse,
      },
      secondary: {
        backgroundColor: vars.color.secondary[500],
        color: vars.color.text.primary,
      },
    },
    size: {
      sm: { padding: '8px 16px' },
      md: { padding: '12px 24px' },
      lg: { padding: '16px 32px' },
    },
  },
})

// Component.tsx
import * as styles from './Component.css'

export const Button = ({ variant, size }) => {
  return (
    <button className={styles.button({ variant, size })}>
      Click me
    </button>
  )
}
```

### Style Pattern (One-off Styles)

```typescript
// Component.css.ts
import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const container = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '24px',
  padding: '32px',
  backgroundColor: vars.color.background.primary,
})
```

### Sprinkles Pattern (Utility Classes)

```typescript
// Component.tsx
import { sprinkles } from '@/styles/sprinkles.css'

export const Component = () => {
  return (
    <div className={sprinkles({
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
    })}>
      Content
    </div>
  )
}
```

### Composition Pattern

```typescript
import { cn } from '@/lib/utils'
import * as styles from './Component.css'

// ✅ CORRECT: Compose with cn()
<div className={cn(styles.base, props.className)} />

// ❌ WRONG: String concatenation
<div className={styles.base + ' ' + props.className} />
```

---

## Theme Token Reference

### Available Token Categories

| Category      | Usage                  | Example                   |
| ------------- | ---------------------- | ------------------------- |
| Colors        | `vars.color.*`         | `vars.color.primary[500]` |
| Typography    | `vars.fontSize.*`      | `vars.fontSize.h1`        |
| Border Radius | `vars.borderRadius.*`  | `vars.borderRadius.md`    |
| Z-Index       | `vars.zIndex.*`        | `vars.zIndex.modal`       |
| Overlays      | `vars.color.overlay.*` | `vars.color.overlay.dark` |
| Spacing       | Hardcoded px/rem       | `'16px'`, `'24px'`        |

### Z-Index Layers (Semantic Names)

```typescript
vars.zIndex.base // 0 - Base layer
vars.zIndex.dropdown // 1000 - Dropdowns, popovers
vars.zIndex.sticky // 1020 - Sticky elements
vars.zIndex.fixed // 1030 - Fixed positioned elements
vars.zIndex.modal // 1040 - Modal backdrops
vars.zIndex.modalContent // 1050 - Modal content
vars.zIndex.popover // 1060 - Popovers (above modals)
vars.zIndex.tooltip // 1070 - Tooltips (above everything)
vars.zIndex.notification // 1080 - Notifications, toasts
```

---

## Validation Commands

### Manual Validation

```bash
bun run lint              # ESLint check
bun run lint:fix          # ESLint auto-fix
bun run format            # Prettier format
bun run type-check        # TypeScript check
bun run validate          # All checks (lint + format + types)
```

### AI-Powered Validation

```bash
bun run cursor:validate           # Deep validation report
bun run cursor:validate:fix       # Batch auto-fix
bun run cursor:validate:cleanup   # Clean old reports
```

### Custom Validation Script

```bash
# Run custom validation (folder structure, naming, theme tokens)
node .cursor/validate-rules.js
```

---

## File Creation Templates

### New Component (UI)

```bash
mkdir -p src/components/ui/[component-name]
touch src/components/ui/[component-name]/[Component].tsx
touch src/components/ui/[component-name]/[Component].css.ts
touch src/components/ui/[component-name]/index.ts
```

```typescript
// [Component].tsx
import * as styles from './[Component].css'

type [Component]Props = {
  // Props here
}

export const [Component] = (props: [Component]Props) => {
  return <div className={styles.container}>Content</div>
}

export type { [Component]Props }

// [Component].css.ts
import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const container = style({
  padding: '16px',
})

// index.ts
export { [Component], type [Component]Props } from './[Component]'
```

### New Page

```bash
mkdir -p src/pages/[page-name]
touch src/pages/[page-name]/[Page].page.tsx
touch src/pages/[page-name]/[Page].page.css.ts
touch src/pages/[page-name]/index.ts
```

```typescript
// [Page].page.tsx
import * as styles from './[Page].page.css'

export const [Page] = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Page Title</h1>
    </div>
  )
}

// [Page].page.css.ts
import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const container = style({
  padding: '24px',
})

export const title = style({
  fontSize: vars.fontSize.h1,
  color: vars.color.text.primary,
})

// index.ts
export { [Page] } from './[Page].page'
```

Add to `src/constants/paths.ts`:

```typescript
export const PATHS = {
  // ... existing
  [PAGE_NAME]: '/[page-name]',
} as const
```

### Page Section

```bash
mkdir -p src/pages/[page-name]/[section-name]
touch src/pages/[page-name]/[section-name]/[Section].tsx
touch src/pages/[page-name]/[section-name]/[Section].css.ts
touch src/pages/[page-name]/[section-name]/index.ts
```

```typescript
// [Section].tsx
import * as styles from './[Section].css'

export const [Section] = () => {
  return <section className={styles.section}>Content</section>
}

// [Section].css.ts
import { style } from '@vanilla-extract/css'

export const section = style({
  padding: '32px',
})

// index.ts
export { [Section] } from './[Section]'
```

---

## Common Violations & Fixes

### Violation: Hardcoded Colors

```typescript
// ❌ VIOLATION
export const button = style({
  backgroundColor: '#3b82f6',
  color: '#ffffff',
})

// ✅ FIX
import { vars } from '@/styles/theme.css'
export const button = style({
  backgroundColor: vars.color.primary[500],
  color: vars.color.text.inverse,
})
```

### Violation: Wrong Import Order

```typescript
// ❌ VIOLATION
import * as styles from './Button.css'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

// ✅ FIX (run `bun run lint:fix` to auto-correct)
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import * as styles from './Button.css'
```

### Violation: Default Export

```typescript
// ❌ VIOLATION
export default function Button() { ... }

// ✅ FIX
export const Button = () => { ... }
```

### Violation: Inline Styles

```typescript
// ❌ VIOLATION
<div style={{ display: 'flex', gap: '16px' }}>

// ✅ FIX (Option 1: Sprinkles)
import { sprinkles } from '@/styles/sprinkles.css'
<div className={sprinkles({ display: 'flex', gap: 4 })}>

// ✅ FIX (Option 2: Style file)
import * as styles from './Component.css'
<div className={styles.container}>
```

### Violation: Constants Inside Component

```typescript
// ❌ VIOLATION
export const Page = () => {
  const features = ['Feature 1', 'Feature 2']
  return <FeatureList features={features} />
}

// ✅ FIX
const FEATURES = ['Feature 1', 'Feature 2']
export const Page = () => {
  return <FeatureList features={FEATURES} />
}
```

### Violation: Component Not Extracted

```typescript
// ❌ VIOLATION: 20 lines of nav JSX inline
export const Page = () => {
  return (
    <div>
      <nav>
        {/* 20 lines of navigation */}
      </nav>
      <main>...</main>
    </div>
  )
}

// ✅ FIX: Extract to Navigation component
import { Navigation } from '@/components/layouts'
export const Page = () => {
  return (
    <div>
      <Navigation />
      <main>...</main>
    </div>
  )
}
```

### Violation: Duplicate Components

```typescript
// ❌ VIOLATION: Same component in 2 pages
src / pages / home / feature - list / FeatureList.tsx
src / pages / about / feature - list / FeatureList.tsx

// ✅ FIX: Move to common
src / components / common / feature - list / FeatureList.tsx

// Update imports in both pages
import { FeatureList } from '@/components/common'
```

---

## AI Validation Workflow

### How It Works

1. User runs: `bun run cursor:validate`
2. Script executes: `scripts/cursor.sh .cursor/prompts/validate-code.md validation`
3. Script prepends: `.cursor/cursor-script-rules.md` (automation rules)
4. AI receives combined prompt with full codebase context
5. AI validates against `.cursor/RULES.md`
6. Results saved to: `.cursor/results/[timestamp]-validation.md`
7. Previous report renamed to: `*.prev.md` (only 1 kept)

### Auto-Fix Workflow

1. User runs: `bun run cursor:validate:fix`
2. Script executes: `scripts/cursor.sh .cursor/prompts/fix-violations.md fix`
3. AI reads latest validation report
4. AI groups violations by type
5. AI fixes all violations in batch (not one-by-one)
6. AI verifies fixes: `bun run lint:fix && bun run build`
7. Results saved to: `.cursor/results/[timestamp]-fix.md`

### Key Files

| File                                | Purpose                                        |
| ----------------------------------- | ---------------------------------------------- |
| `.cursor/RULES.md`                  | Complete rules documentation (source of truth) |
| `.cursor/cursor-script-rules.md`    | AI automation behavior rules                   |
| `.cursor/prompts/validate-code.md`  | Validation prompt template                     |
| `.cursor/prompts/fix-violations.md` | Auto-fix prompt template                       |
| `scripts/cursor.sh`                 | Shell script wrapper                           |
| `.cursor/results/*.md`              | Validation and fix reports                     |

---

## Decision Trees

### Where Should This Component Go?

```
START
├─ Is it a UI primitive? (Button, Input, Dialog, Select)
│  YES → components/ui/[component-name]/
│
├─ Is it a layout component? (Navigation, Header, Footer, Sidebar)
│  YES → components/layouts/[component-name]/
│
├─ Is it used in 2+ pages?
│  YES → components/common/[component-name]/
│
├─ Is it domain-specific? (UserProfile, ProductCard, OrderSummary)
│  YES → components/features/[component-name]/
│
└─ Is it page-specific?
   YES → pages/[page-name]/[section-name]/
```

### Should I Extract This JSX Block?

```
START
├─ Is it > 15 lines of JSX?
│  YES → EXTRACT
│
├─ Does it have clear semantic meaning? (nav, header, card, list)
│  YES → EXTRACT
│
├─ Does it contain state, effects, or business logic?
│  YES → EXTRACT
│
├─ Could it be reused or tested independently?
│  YES → EXTRACT
│
├─ Does it have dedicated class names suggesting it's a unit?
│  YES → EXTRACT
│
└─ Is it < 10 lines and simple markup?
   YES → KEEP INLINE
```

### Should I Create a .css.ts File or Use Sprinkles?

```
START
├─ Is it a one-off utility style? (display: flex, padding, etc.)
│  YES → Use sprinkles
│
├─ Does the component have variants or recipes?
│  YES → Create .css.ts with recipe()
│
├─ Does it have unique, complex styles?
│  YES → Create .css.ts with style()
│
└─ Is it just layout/spacing?
   YES → Use sprinkles
```

---

## React 19 Patterns (Modern Only)

### Hooks (No Class Components)

```typescript
// ✅ Functional components only
export const Component = () => {
  const [state, setState] = useState(initialState)
  useEffect(() => { ... }, [deps])
  return <div>...</div>
}

// ❌ No class components
class Component extends React.Component { ... }  // Forbidden
```

### No Legacy Patterns

```typescript
// ❌ No forwardRef (React 19 handles this natively)
export const Input = forwardRef((props, ref) => { ... })  // Avoid

// ✅ Direct ref prop
export const Input = (props: { ref?: Ref<HTMLInputElement> }) => {
  return <input ref={props.ref} />
}
```

---

## Path Alias Configuration

All internal imports use `@/` alias:

```typescript
// ✅ CORRECT: Use @/ alias
import { Button } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { PATHS } from '@/constants/paths'
import { vars } from '@/styles/theme.css'

// ❌ WRONG: Relative paths across directories
import { Button } from '../../../components/ui/Button'
```

**Exception**: Relative imports within same directory are OK:

```typescript
import { helper } from './utils'
import * as styles from './Component.css'
```

---

## Pre-Commit Hook Flow

```
git commit -m "message"
    ↓
1. lint-staged runs on staged files
   - ESLint (with auto-fix)
   - Prettier (with auto-format)
    ↓
2. Custom validation (.cursor/validate-rules.js)
   - Folder structure checks
   - Naming convention checks
   - Theme token usage checks
    ↓
3. Commit succeeds ✅ or blocks ❌ with specific errors
```

**If blocked**:

```bash
bun run lint:fix              # Auto-fix ESLint
bun run format                # Format code
bun run cursor:validate:fix   # AI batch fix
git commit -m "message"       # Retry
```

---

## Quick Reference: Essential Files

| File                              | Purpose                                            |
| --------------------------------- | -------------------------------------------------- |
| `.cursor/RULES.md`                | **READ THIS FIRST** - Complete rules documentation |
| `.eslint/CUSTOM_RULES_SUMMARY.md` | Custom ESLint rules explanation                    |
| `src/styles/theme.css.ts`         | Design tokens (colors, typography, spacing)        |
| `src/styles/colors.ts`            | Type-safe color palette                            |
| `src/constants/paths.ts`          | Centralized route paths                            |
| `scripts/cursor.sh`               | AI validation wrapper script                       |
| `package.json`                    | Scripts and dependencies                           |
| `eslint.config.js`                | ESLint configuration                               |
| `tsconfig.json`                   | TypeScript configuration                           |

---

## AI Prompt Tips for This Codebase

When working with this codebase as an AI assistant:

1. **Always reference `.cursor/RULES.md` first** for architectural decisions
2. **Check existing patterns** in `src/components/` and `src/pages/`
3. **Use decision trees** in this guide for component placement
4. **Follow template patterns** for creating new files
5. **Apply fixes in batch** when multiple similar issues exist
6. **Verify with validation commands** after making changes
7. **Use theme tokens** from `vars` object, never hardcode colors/fonts/radii
8. **Extract components proactively** when >15 lines of semantic JSX
9. **Consolidate duplicates** if same component exists in 2+ pages
10. **Maintain folder structure strictly** - it's enforced by validation

---

## Summary for AI Assistants

**Core Principle**: This codebase enforces strict architectural patterns through automated validation. Your role is to:

- Apply patterns consistently
- Extract components proactively
- Use theme tokens exclusively
- Follow file structure strictly
- Batch similar fixes together
- Reference `.cursor/RULES.md` for any ambiguity

**The validation system is your friend** - it catches mistakes early and teaches proper patterns. Trust it and follow its guidance.

**When in doubt**: Check `.cursor/RULES.md` → Look at existing similar code → Apply the pattern → Validate
