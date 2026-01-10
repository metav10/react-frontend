# Code Standards & Best Practices

This document outlines the enforced code standards for this project. These rules are automatically validated during pre-commit hooks.

## Quick Commands

```bash
# Validate code
bun run lint              # ESLint check
bun run format:check      # Prettier check
bun run type-check        # TypeScript check
bun run validate          # All checks
bun run cursor:validate   # AI-powered deep validation

# Auto-fix issues
bun run lint:fix              # Auto-fix ESLint errors
bun run format                # Auto-format with Prettier
bun run cursor:validate:fix   # AI-powered fix (batch mode)
bun run cursor:validate:cleanup # Cleanup old validation results
```

## Table of Contents

- [Folder Structure](#folder-structure)
- [Component Patterns](#component-patterns)
- [Naming Conventions](#naming-conventions)
- [Import/Export Patterns](#import-export-patterns)
- [TypeScript Standards](#typescript-standards)
- [React Best Practices](#react-best-practices)
- [Vanilla-Extract Styling Standards](#vanilla-extract-styling-standards)

---

## Folder Structure

All code must follow this organizational structure:

```
src/
├── components/
│   ├── ui/              # Reusable UI primitives (Button, Input, Dialog, etc.)
│   │   ├── button/      # Component folder (lowercase)
│   │   │   ├── Button.tsx        # Component (PascalCase)
│   │   │   ├── Button.css.ts     # Colocated styles
│   │   │   └── index.ts          # Barrel export
│   │   ├── dialog/
│   │   │   ├── Dialog.tsx
│   │   │   ├── Dialog.css.ts
│   │   │   └── index.ts
│   │   └── index.ts     # Barrel exports for all UI components
│   ├── common/          # Shared components used across multiple pages (not UI primitives)
│   │   ├── feature-list/         # Example: FeatureList used in Home + About
│   │   │   ├── FeatureList.tsx
│   │   │   ├── FeatureList.css.ts
│   │   │   └── index.ts
│   │   └── index.ts     # Barrel exports for common components
│   ├── features/        # Feature-specific domain components (same pattern)
│   └── layouts/         # Layout components (Navigation, Header, Footer)
├── pages/               # Page components (flat structure preferred)
│   ├── [page-name]/     # Page-specific folder (lowercase kebab-case)
│   │   ├── [PageName].page.tsx      # Main page component (required naming)
│   │   ├── [PageName].page.css.ts   # Page styles (colocated)
│   │   ├── [section-name]/          # Page section in own folder (flat, no sections/ wrapper)
│   │   │   ├── [SectionName].tsx    # Section component
│   │   │   ├── [SectionName].css.ts # Section styles (colocated)
│   │   │   └── index.ts             # Section barrel export
│   │   ├── use[Hook].ts             # Page-specific hooks
│   │   ├── [util].utils.ts          # Page-specific utils
│   │   └── index.ts                 # Page barrel export
├── hooks/               # Custom React hooks (useXxx) - Reusable only
├── constants/           # Global constants (paths, config, enums)
│   └── paths.ts         # React Router paths (PATHS constant)
├── lib/                 # Utilities, helpers, non-React code - Reusable only
├── services/            # API calls, external services
├── stores/              # State management (if needed)
├── styles/              # Global vanilla-extract styles ONLY
│   ├── theme.css.ts     # Design tokens (uses colors from colors.ts)
│   ├── colors.ts        # Type-safe color palette (imported by theme)
│   ├── sprinkles.css.ts # Utility system definition
│   └── global.css.ts    # Global styles, CSS reset
├── types/               # TypeScript type definitions
└── utils/               # Pure utility functions - Reusable only
```

### Rules

- ✅ **All folders are lowercase kebab-case** (e.g., `button/`, `dialog/`, `demo-buttons/`, `user-profile/`)
- ✅ **Component files are PascalCase** (e.g., `Button.tsx`, `Dialog.tsx`, `Counter.tsx`)
- ✅ **Page files are PascalCase** (e.g., `Home.page.tsx`, `About.page.tsx`)
- ✅ **Prefer flat folder structure** - Avoid nested folders unless absolutely necessary (e.g., no `sections/` wrapper folder)
- ✅ **Styles MUST be colocated** with components/pages (`Button.tsx` + `Button.css.ts`)
- ✅ **Use barrel exports** (`index.ts`) for clean imports
- ✅ **Avoid inline styles** - Create `.css.ts` files instead of inline sprinkles
- ✅ **Extract reusable sections** - If page > 100 lines or has repeated patterns, extract to `sections/`
- ✅ Reusable components in `components/` directory
- ✅ Page components in `pages/` directory with sections pattern
- ✅ Reusable hooks in `hooks/` directory
- ✅ **Global styles ONLY in `src/styles/`** (theme, sprinkles, global reset)
- ✅ **Identify duplicate components** - If the same component exists in multiple pages, move to `components/common/`
- ✅ **Component category guidelines:**
  - `components/ui/` → Reusable UI primitives (Button, Input, Dialog, Select, etc.)
  - `components/common/` → Shared components used across pages (FeatureList, StatsCard, etc.)
  - `components/features/` → Feature-specific domain components (UserProfile, ProductCard, etc.)
  - `components/layouts/` → Layout components (Navigation, Header, Footer, Sidebar)
  - `pages/[page]/[section]/` → Page-specific sections (not reusable elsewhere)
- ❌ **NO component recipes in `src/styles/recipes/`** - colocate with components!
- ❌ **NO excessive inline sprinkles** - Extract to `.css.ts` files
- ❌ **NO duplicate components** - If identical component exists in 2+ pages, it belongs in `components/common/`
- ❌ No files in `src/` root except `main.tsx`, `App.tsx`

---

## Component Patterns

### File Structure

Every component file must follow this structure:

```typescript
// 1. React imports (first)
import { useState, useEffect } from 'react'

// 2. External library imports
import { SomeLib } from 'some-library'

// 3. Internal imports (using @/ alias)
import { useAuth } from '@/hooks/useAuth'
import { formatDate } from '@/lib/utils'

// 4. Style imports (LAST - colocated in same folder)
import * as styles from './Component.css'

// 5. Types/Interfaces
type ComponentProps = {
  title: string
  onAction: () => void
}

// 6. Component definition
export const Component = ({ title, onAction }: ComponentProps) => {
  // Component logic
  return <div className={styles.container}>{title}</div>
}

// 7. Additional named exports (if needed)
export type { ComponentProps }
```

### Rules

- ✅ **Named exports only** - No `export default`
- ✅ Props interface named `<ComponentName>Props`
- ✅ Separate business logic from presentation
- ✅ Use composition over prop drilling
- ❌ No inline function definitions in JSX (extract to variables)
- ✅ Keep components under 250 lines (split if larger)
- ✅ Use React19 features and avoid legacy features
- ✅ move complex logic to hooks
- ✅ prioritize performance and readability over complexity
- ✅ prioritize styles in css.ts files over inline styles in tsx files

---

## Naming Conventions

### Files & Folders

- **Components**: PascalCase - `Button.tsx`, `UserProfile.tsx`, `DialogContent.tsx`
- **Hooks**: camelCase with `use` prefix - `useAuth.ts`, `useLocalStorage.ts`, `useDebounce.ts`
- **Utils**: camelCase - `formatDate.ts`, `apiClient.ts`, `validators.ts`
- **Vanilla-extract files**: `*.css.ts` extension - `Button.css.ts`, `theme.css.ts`

### Code

- **Types/Interfaces**: PascalCase - `User`, `ApiResponse`, `ButtonProps`
- **Constants**: SCREAMING_SNAKE_CASE - `API_BASE_URL`, `MAX_RETRIES`, `DEFAULT_TIMEOUT`
- **Variables**: camelCase - `userData`, `isLoading`, `handleClick`
- **Functions**: camelCase - `fetchUser`, `formatCurrency`, `validateEmail`

### Vanilla-Extract Specific

- **Recipes**: camelCase - `button`, `dialogContent`, `cardVariant`
- **Style objects**: camelCase - `container`, `wrapper`, `headerBase`
- **Theme vars**: camelCase - `vars.color.primary`, `vars.fontSize.h1`, `vars.borderRadius.md`

---

## Import/Export Patterns

### Import Order (Enforced by ESLint)

```typescript
// 1. React imports
import { useState } from 'react'

// 2. External libraries - UI components & routing (via centralized file)
import { Link, DialogRoot } from '@/lib/external-components'

// 3. External libraries - other packages (node_modules)
import { useQuery } from '@tanstack/react-query'

// 4. Internal aliases (@/...)
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'

// 5. Relative imports (./..., ../...)
import { helper } from './utils'
import { config } from '../config'

// 6. Style imports (ALWAYS LAST)
import * as styles from './Component.css'
```

**IMPORTANT**: Always import external UI components and routing from `@/lib/external-components`, not directly from npm packages.

### Centralized External Components Pattern

All external UI libraries, routing components, and icons MUST be imported through `@/lib/external-components.ts`:

**Why:**

- Single source of truth for external dependencies
- Easy library swapping (edit one file to replace libraries)
- Ensures imports are verified to work with library's actual API
- Consistent naming across codebase
- Better tree-shaking and bundle optimization

**Rules:**

- ✅ Import ALL external UI components from `@/lib/external-components`
- ✅ Import routing components (Link, Navigate, etc.) from `@/lib/external-components`
- ✅ Import icons from `@/lib/external-components`
- ❌ NEVER import directly from `react-router-dom`, `@base-ui/react`, `lucide-react`, etc.
- ✅ When adding new external components, add them to `@/lib/external-components.ts` first
- ✅ Verify imports work correctly by checking library documentation and testing

**Example:**

```typescript
// ❌ BAD - Direct imports from packages
import { Link } from 'react-router-dom'
import { Dialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'

// ✅ GOOD - Centralized imports
import { Link, DialogRoot, DialogBackdrop, X } from '@/lib/external-components'
```

### Library Migration Guidelines

When updating or migrating external libraries (e.g., Radix UI → Base UI):

**CRITICAL STEPS:**

1. **Research library documentation FIRST**
   - Read official documentation for the new library
   - Check API reference for specific components
   - Look for migration guides
   - Verify import patterns and component structure

2. **Verify package exports**

   ```bash
   # Check what's actually exported
   node -e "const pkg = require('package-name'); console.log(Object.keys(pkg))"

   # Check TypeScript definitions
   cat node_modules/package-name/dist/index.d.ts
   ```

3. **Test imports in isolation**
   - Create a test file to verify imports work
   - Check for namespace exports (e.g., `Dialog.Root`) vs named exports
   - Verify type-only exports vs runtime exports
   - Test with TypeScript `verbatimModuleSyntax` if enabled

4. **Update `src/lib/external-components.ts`**
   - Import from correct path
   - Handle namespace exports correctly
   - Re-export with consistent naming convention
   - Export types separately if needed

5. **Update wrapper components**
   - Modify `src/components/ui/*` to match new API
   - Maintain same external interface for consumers
   - Update prop mappings if API changed

6. **Validate thoroughly**
   - Run `bun run lint` - Check for linting errors
   - Run `bun run type-check` - Verify TypeScript types
   - Run `bun run build` - Ensure production build works
   - Run `bun run dev` - Test in development (watch terminal for TypeScript errors)
   - **Run `bun run cursor:fix` in a loop until clean**
     ```bash
     # Runs validation fix twice automatically
     bun run cursor:fix
     # If still showing errors, run again
     bun run cursor:fix
     # Repeat until "No errors found"
     ```
     **Why loop?** AI fixes may introduce new issues or only partially fix problems. The `cursor:fix` command runs validation twice automatically, but may need multiple runs until completely clean.
   - Manual testing - Test all interactive features
   - Accessibility testing - Keyboard navigation, screen readers

7. **Update documentation**
   - Document API differences in comments
   - Update README.md with migration notes
   - Update AI_README.md with lessons learned
   - Update this file if architectural changes needed

**Example: Base UI Dialog Migration**

```typescript
// ❌ WRONG - Assumed it worked like Radix UI
import { Dialog, DialogBackdrop } from '@base-ui/react/dialog'

// ✅ CORRECT - Checked documentation, Base UI uses namespace
import { Dialog } from '@base-ui/react/dialog'

// Re-export with our naming convention
export const DialogRoot = Dialog.Root
export const DialogBackdrop = Dialog.Backdrop
export const DialogPopup = Dialog.Popup
export const DialogPortal = Dialog.Portal
// ... etc
```

**Common Migration Mistakes:**

- ❌ Assuming new library has same API as old library
- ❌ Not checking TypeScript type exports vs runtime exports
- ❌ Skipping documentation research
- ❌ Not testing imports before implementing across codebase
- ❌ Forgetting to update wrapper components
- ❌ Not validating interactive features work correctly

### Export Rules

- ✅ **Always use named exports** - `export const Button = ...`
- ❌ **Never use default exports** - Enforced by ESLint
- ✅ Use barrel exports (`index.ts`) for cleaner imports
- ✅ Export types when needed - `export type { ButtonProps }`

### Path Aliases

- ✅ **Always use `@/` alias** for internal imports
- ✅ **Always import external components from `@/lib/external-components`**
- ❌ Don't use relative paths for cross-directory imports
- ❌ Don't import UI components directly from npm packages

```typescript
// ✅ Good - Internal imports with alias
import { Button } from '@/components/ui/Button'

// ✅ Good - External components via centralized file
import { Link, DialogRoot } from '@/lib/external-components'

// ❌ Bad - Relative paths
import { Button } from '../../../components/ui/Button'

// ❌ Bad - Direct external imports (bypass centralized file)
import { Link } from 'react-router-dom'
import * as Dialog from '@base-ui-components/react/Dialog'
```

### Centralized External Components

**All external UI components and routing must be imported from `@/lib/external-components`.**

**Location:** `src/lib/external-components.ts`

**Purpose:**

- Single source of truth for external dependencies
- Easy library replacement (edit one file to swap libraries)
- Consistent APIs across the codebase
- Better tree-shaking and bundle optimization

**Examples of what's centralized:**

- React Router components (Link, Route, Routes, BrowserRouter, useNavigate, etc.)
- Base UI primitives (Dialog, Popover, Tooltip, etc.)
- Icons (from @radix-ui/react-icons)

**When to add to centralized file:**

- Adding a new external UI library
- Adding routing utilities
- Adding commonly-used external components

---

## TypeScript Standards

### Strict Mode

- ✅ Always use strict mode (already configured)
- ✅ **Explicit return types for utility/helper functions** (recommended, not required for React components)
- ❌ No `any` types (use `unknown` if truly dynamic)
- ✅ Use discriminated unions for complex states
- ✅ Prefer `type` over `interface` for object shapes (enforced by ESLint)

### Type Safety

**Return Types:**

```typescript
// ✅ Good - Explicit return type for utility functions
export function calculateTotal(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price, 0)
}

// ✅ Also acceptable - TypeScript infers return type
export function calculateTotal(items: Item[]) {
  return items.reduce((sum, item) => sum + item.price, 0)
}

// ✅ React components - explicit return type NOT required
export const Button = ({ label }: ButtonProps) => {
  return <button>{label}</button>
}

// ❌ Don't force return types on components (adds noise)
export const Button = ({ label }: ButtonProps): JSX.Element => {
  return <button>{label}</button>
}

// ✅ Good - Discriminated union
type LoadingState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: User[] }
  | { status: 'error'; error: Error }

// ❌ Bad - Any type
const data: any = await fetchUser()
```

---

## React Best Practices

### Routing with PATHS Constant

**Always use the centralized PATHS constant for routes and import routing components from the centralized file:**

```typescript
// ❌ Bad - Hardcoded paths and direct imports
import { Link } from 'react-router-dom'
<Link to="/about">About</Link>
<Route path="/about" element={<About />} />
navigate('/about')

// ✅ Good - Use PATHS constant and centralized imports
import { PATHS } from '@/constants/paths'
import { Link } from '@/lib/external-components'

<Link to={PATHS.ABOUT}>About</Link>
<Route path={PATHS.ABOUT} element={<About />} />
navigate(PATHS.ABOUT)
```

**Location:** `src/constants/paths.ts`

**Benefits:**

- ✅ Single source of truth for all routes
- ✅ Type-safe route references
- ✅ Easy refactoring (change path in one place)
- ✅ Avoid typos and broken links
- ✅ IDE auto-complete support

**When adding new routes:**

1. Add path to `PATHS` constant in `src/constants/paths.ts`
2. Use the constant in `<Route>` definitions
3. Use the constant in `<Link>` and `navigate()` calls

### Component Guidelines

- ✅ Use functional components only (no class components)
- ✅ Hooks at top of component (no conditional hooks)
- ✅ **Extract complex JSX into separate components** (keep components under 100 lines)
- ✅ **Extract logical sections into separate files** (see Component Extraction Rule below)
- ✅ **Create `.css.ts` files** instead of inline sprinkles (better performance & maintainability)
- ✅ **NO inline styles** - Always use `.css.ts` files, even for simple styles
- ✅ Use proper dependency arrays in hooks
- ✅ Use React19 features and avoid legacy features
- ✅ **Constants MUST be defined outside components** - Extract to file scope or separate `.constants.ts` file

### Constants Placement Rule

**Constants should never be defined inside component functions.**

```typescript
// ❌ BAD: Constants inside component (recreated on every render)
export const MyPage = () => {
  const features = ['Feature 1', 'Feature 2', 'Feature 3']
  const config = { timeout: 5000, retries: 3 }

  return <FeatureList features={features} />
}

// ✅ GOOD: Constants outside component (same file, small arrays/objects)
const FEATURES = ['Feature 1', 'Feature 2', 'Feature 3']
const CONFIG = { timeout: 5000, retries: 3 }

export const MyPage = () => {
  return <FeatureList features={FEATURES} />
}

// ✅ BEST: Large constants in separate file
// features.constants.ts
export const HOME_FEATURES = ['Feature 1', 'Feature 2', ...20 more]
export const ABOUT_FEATURES = ['Feature A', 'Feature B', ...15 more]

// MyPage.page.tsx
import { HOME_FEATURES } from './features.constants'

export const MyPage = () => {
  return <FeatureList features={HOME_FEATURES} />
}
```

**When to use separate constants file:**

- Array/object with > 5 items
- Multiple related constants (group them)
- Constants shared across multiple files
- Large configuration objects

**Naming:**

- Use `SCREAMING_SNAKE_CASE` for constants
- Use descriptive names: `HOME_FEATURES`, not `FEATURES`
- File name: `[name].constants.ts` (e.g., `features.constants.ts`, `config.constants.ts`)

### Component Extraction Rule

**When to extract a component:**

Extract JSX blocks into separate components when:

1. **Size:** Block is > 15 lines of JSX
2. **Purpose:** Has clear semantic meaning (nav, header, footer, card, list, feature-list, etc.)
3. **Complexity:** Contains state, effects, or business logic
4. **Reusability:** Could be used elsewhere or tested independently
5. **Semantic grouping:** Represents a logical unit (e.g., feature list, stats section, testimonial card)

**Specific patterns to extract:**

```typescript
// ❌ Feature list inline (should be extracted)
<div className={styles.featureList}>
  <p className={styles.featureText}>
    ✅ Feature 1<br />
    ✅ Feature 2<br />
    ✅ Feature 3<br />
    ✅ Feature 4
  </p>
</div>

// ✅ Extract to FeatureList component
<FeatureList
  features={[
    'Feature 1',
    'Feature 2',
    'Feature 3',
    'Feature 4'
  ]}
/>

// ❌ Stats section inline (should be extracted)
<div className={styles.stats}>
  <div className={styles.stat}>
    <span className={styles.statNumber}>1000+</span>
    <span className={styles.statLabel}>Users</span>
  </div>
  <div className={styles.stat}>
    <span className={styles.statNumber}>50+</span>
    <span className={styles.statLabel}>Features</span>
  </div>
</div>

// ✅ Extract to StatsSection component
<StatsSection stats={statsData} />
```

**Where to extract:**

```typescript
// ❌ Don't keep everything in one file
export const Page = () => {
  return (
    <div>
      <nav>...</nav>        {/* 20 lines - extract! */}
      <header>...</header>  {/* 30 lines - extract! */}
      <div>...features...</div> {/* 12 lines, semantic group - extract! */}
      <main>...</main>      {/* 50 lines - extract! */}
    </div>
  )
}

// ✅ Extract to separate components
// If needs styles: create folder with Component.tsx + Component.css.ts
// If no styles needed: single file Component.tsx

src/components/layouts/
├── navigation/
│   ├── Navigation.tsx
│   ├── Navigation.css.ts     # Has styles, so in folder
│   └── index.ts
├── Header.tsx                 # Simple, no styles, single file
└── Footer.tsx                 # Simple, no styles, single file

src/pages/home/
├── feature-list/
│   ├── FeatureList.tsx        # Extracted feature list
│   ├── FeatureList.css.ts
│   └── index.ts
└── Home.page.tsx              # Main page, imports FeatureList
```

**Extraction locations:**

- **Layout components** → `src/components/layouts/` (nav, header, footer, sidebar)
- **UI components** → `src/components/ui/` (reusable primitives: Button, Input, Dialog)
- **Common components** → `src/components/common/` (shared across pages: FeatureList, StatsCard)
- **Feature components** → `src/components/features/` (feature-specific, cross-page)
- **Page sections** → `src/pages/[page]/[section-name]/` (page-specific, flat structure)

**Detection triggers:**

- JSX block > 10 lines with clear semantic purpose
- Repeated structure (lists, cards, items)
- Self-contained markup with dedicated class names
- Could be named with a clear, singular purpose (FeatureList, StatsCard, TestimonialSection)

### Reusable Component Detection Rule

**CRITICAL:** If the same component exists in 2+ pages, it MUST be moved to a shared location.

**How to identify:**

1. **Identical component files** - Same file name, similar structure
2. **Same functionality** - Both components do the same thing with same props
3. **Minor differences** - Props can handle variations (e.g., different feature lists)

```typescript
// 🚨 VIOLATION: Duplicate components in different pages
src / pages / home / feature - list / FeatureList.tsx // ❌ Duplicate
src / pages / about / feature - list / FeatureList.tsx // ❌ Duplicate

// ✅ CORRECT: Single shared component
src / components / common / feature - list / FeatureList.tsx // ✅ Shared
src / pages / home / Home.page.tsx // imports from @/components/common
src / pages / about / About.page.tsx // imports from @/components/common
```

**Decision tree:**

1. **Is it used in 2+ pages?**
   - YES → Move to `components/common/`
   - NO → Keep in `pages/[page]/`

2. **Is it a UI primitive (Button, Input, Dialog)?**
   - YES → Move to `components/ui/`
   - NO → Continue

3. **Is it a layout component (Nav, Header, Footer)?**
   - YES → Move to `components/layouts/`
   - NO → Continue

4. **Is it feature/domain specific (UserProfile, ProductCard)?**
   - YES → Move to `components/features/`
   - NO → Use `components/common/`

**Examples of common components:**

- `FeatureList` - Used in Home + About pages
- `StatsCard` - Used in multiple pages
- `Testimonial` - Used across pages
- `PricingCard` - Shared pricing display
- `SocialLinks` - Footer + About page

**When NOT to share:**

- Components with different behavior despite similar names
- Page-specific logic that happens to look similar
- Temporary similarity that will diverge in the future

**Refactoring duplicate components:**

```typescript
// Before: Duplicates in pages
src/pages/home/feature-list/FeatureList.tsx
src/pages/about/feature-list/FeatureList.tsx

// After: Shared component
src/components/common/feature-list/
├── FeatureList.tsx
├── FeatureList.css.ts
└── index.ts

// Usage in pages
import { FeatureList } from '@/components/common'
```

### Page-Specific Guidelines

- ✅ **Page files use PascalCase** (e.g., `Home.tsx`, `About.tsx`, `Counter.tsx`)
- ✅ **Create `[PageName].css.ts`** for page-level styles (no inline sprinkles)
- ✅ **Extract sections if page > 100 lines** into `sections/` folder
- ✅ **Colocate section styles** with section components (`Counter.tsx` + `Counter.css.ts`)
- ✅ **Use sections pattern** for complex pages with multiple logical blocks

**Example page structure (flat, no nested sections/ folder):**

```
src/pages/home/
├── Home.page.tsx           # Main page (< 100 lines, orchestrates sections)
├── Home.page.css.ts        # Page-level styles
├── counter/                # Section directly in home/ (lowercase kebab-case)
│   ├── Counter.tsx         # Section component
│   ├── Counter.css.ts      # Section styles (colocated)
│   └── index.ts            # Barrel export
├── demo-buttons/           # Another section (lowercase kebab-case)
│   ├── DemoButtons.tsx
│   ├── DemoButtons.css.ts
│   └── index.ts
├── dialog-demo/            # Another section (lowercase kebab-case)
│   ├── DialogDemo.tsx
│   ├── DialogDemo.css.ts
│   └── index.ts
└── index.ts                # Barrel export
```

**Key Principles:**

- ✅ Flat structure: sections go directly into page folder
- ✅ Folder names: lowercase kebab-case (`counter/`, `demo-buttons/`)
- ✅ File names: PascalCase (`Counter.tsx`, `DemoButtons.tsx`)
- ❌ Avoid extra nesting: No `sections/` wrapper folder

---

## Vanilla-Extract Styling Standards

### File Extension & Location

- ✅ All style files **MUST** use `.css.ts` extension
- ❌ **No `.css`, `.scss`, `.sass`, `.less` files allowed**
- ✅ Global styles only in `src/styles/` directory
- ✅ Component-specific styles colocated: `Component.tsx` + `Component.css.ts`

### Named Exports Only

```typescript
// ✅ Good - Named exports
export const button = recipe({ ... })
export const container = style({ ... })

// ❌ Bad - Default export
export default recipe({ ... })
```

### Style Import Pattern

```typescript
// ✅ Good - Styles imported LAST
import { useState } from 'react'
import { SomeLib } from 'some-lib'
import { useHook } from '@/hooks/useHook'
import * as styles from './Component.css'

// ❌ Bad - Styles not last
import * as styles from './Component.css'
import { useState } from 'react'
```

### Use Theme Tokens (Enforced)

**Always reference theme vars for colors, typography, radii, z-index, and overlays. Use hardcoded pixel values for spacing:**

**Theme Token Categories:**

- ✅ **Colors**: Always use `vars.color.*` (defined in `src/styles/colors.ts`)
- ✅ **Typography**: Always use `vars.fontSize.*` (semantic names: h1-h6, body, bodySmall, caption, button)
- ✅ **Border Radius**: Always use `vars.borderRadius.*` (pixel values, not rems)
- ✅ **Z-Index**: Always use `vars.zIndex.*` (semantic names)
- ✅ **Overlays**: Always use `vars.color.overlay.*` (rgba values)
- ❌ **Spacing**: Use hardcoded pixel values like `'16px'`, `'24px'` directly

```typescript
// ✅ Good - Uses theme tokens
import { vars } from '@/styles/theme.css'

export const button = style({
  backgroundColor: vars.color.primary[500],
  padding: '16px', // ✅ Hardcoded spacing is OK
  borderRadius: vars.borderRadius.md,
  fontSize: vars.fontSize.button,
  zIndex: vars.zIndex.dropdown, // ✅ Semantic z-index
})

// ❌ Bad - Hardcoded colors and wrong values
export const button = style({
  backgroundColor: '#3b82f6', // ❌ Will fail pre-commit (use vars.color.*)
  borderRadius: '6px', // ❌ Will fail pre-commit (use vars.borderRadius.*)
  fontSize: '16px', // ❌ Will fail pre-commit (use vars.fontSize.*)
  zIndex: 999, // ❌ Use vars.zIndex.* instead
})
```

### Z-Index Management

**Always use semantic z-index values from theme:**

```typescript
// ✅ Good - Semantic z-index values
import { vars } from '@/styles/theme.css'

export const dropdown = style({
  zIndex: vars.zIndex.dropdown, // 1000
})

export const modal = style({
  zIndex: vars.zIndex.modal, // 1040
})

export const tooltip = style({
  zIndex: vars.zIndex.tooltip, // 1070
})

// ❌ Bad - Magic numbers
export const dropdown = style({
  zIndex: 999, // ❌ What does 999 mean?
})
```

**Available z-index layers (in `vars.zIndex`):**

- `base` (0) - Base layer
- `dropdown` (1000) - Dropdowns, popovers
- `sticky` (1020) - Sticky elements
- `fixed` (1030) - Fixed positioned elements
- `modal` (1040) - Modal backdrops
- `modalContent` (1050) - Modal content
- `popover` (1060) - Popovers (above modals)
- `tooltip` (1070) - Tooltips (above everything)
- `notification` (1080) - Notifications, toasts

### Overlay Colors

**Use theme overlay colors for semi-transparent backgrounds:**

```typescript
// ✅ Good - Theme overlay colors
import { vars } from '@/styles/theme.css'

export const modalOverlay = style({
  backgroundColor: vars.color.overlay.dark, // rgba(0, 0, 0, 0.5)
})

// ❌ Bad - Hardcoded rgba
export const modalOverlay = style({
  backgroundColor: 'rgba(0, 0, 0, 0.5)', // ❌ Use vars.color.overlay.dark
})
```

### No Inline Styles

```typescript
// ✅ Good - Use classes
import * as styles from './Component.css'
<div className={styles.container} />

// ✅ Good - Use sprinkles for utilities
import { sprinkles } from '@/styles/sprinkles.css'
<div className={sprinkles({ display: 'flex', gap: 4 })} />

// ❌ Bad - Inline styles (BLOCKED by validation)
<div style={{ display: 'flex', gap: '16px' }} />  // ❌ Will fail pre-commit
```

### Sprinkles vs Recipes vs Style

- **Sprinkles**: Use for layout, display utilities (spacing uses theme tokens)

  ```typescript
  <div className={sprinkles({ display: 'flex', flexDirection: 'column' })} />
  ```

- **Recipes**: Use for components with variants

  ```typescript
  export const button = recipe({
    base: {
      /* shared styles */
    },
    variants: {
      variant: { primary: {}, secondary: {} },
      size: { sm: {}, md: {}, lg: {} },
    },
  })
  ```

- **Style**: Use for unique one-off styles
  ```typescript
  export const customLayout = style({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  })
  ```

### Composition Pattern

```typescript
import { cn } from '@/lib/utils'

// ✅ Good - Compose with cn()
<div className={cn(styles.base, props.className)} />

// ❌ Bad - String concatenation
<div className={styles.base + ' ' + props.className} />
```

### File Organization Examples

**Global styles (src/styles/):**

```
src/styles/
├── theme.css.ts          # Design tokens (uses colors from colors.ts)
├── colors.ts             # Type-safe color palette (imported by theme)
├── sprinkles.css.ts      # Utility system definition
└── global.css.ts         # Global styles, CSS reset
```

**Component with colocated styles:**

```
src/components/ui/button/
├── Button.tsx            # Component logic
├── Button.css.ts         # Component styles (recipes, variants)
└── index.ts              # Export: export { Button, type ButtonProps } from './Button'
```

**Usage in another component:**

```typescript
// ✅ Good - Clean import from barrel export
import { Button } from '@/components/ui/button'

// ✅ Also good - Direct import
import { Button } from '@/components/ui/button/Button'
```

---

## Validation & Enforcement

### Tools

1. **ESLint** (`eslint.config.js`) - Code quality, import order, TypeScript rules
2. **Prettier** (`.prettierrc`) - Consistent code formatting
3. **Custom validation** (`.cursor/validate-rules.js`) - Project-specific rules:
   - ❌ No inline `style={{}}` props
   - ❌ No `.css`, `.scss` files (only `.css.ts`)
   - ❌ No hardcoded colors/fonts/radii in `.css.ts` files (spacing with hardcoded px/rem is OK)
   - ✅ Proper file naming conventions (PascalCase, camelCase)
   - ❌ No default exports
   - ✅ Correct folder structure

4. **Husky pre-commit hook** (`.husky/pre-commit`) - Automatic validation before commits

### Pre-commit Flow

```bash
git commit -m "message"
  ↓
1. ESLint + Prettier (auto-fix staged files)
  ↓
2. Custom validation (.cursor/validate-rules.js)
  ↓
3. ✅ Commit succeeds  OR  ❌ Commit blocked with fix suggestions
```

### If Pre-commit Fails

Run the suggested fixes:

```bash
bun run lint:fix    # Auto-fix ESLint errors
bun run format      # Format all files
```

Then retry your commit.

---

## Common Violations & Fixes

### ❌ Inline Styles

```typescript
// ❌ Will fail pre-commit
<div style={{ display: 'flex' }}>

// ✅ Fix
import { sprinkles } from '@/styles/sprinkles.css'
<div className={sprinkles({ display: 'flex' })}>
```

### ❌ Hardcoded Colors

```typescript
// ❌ Will fail pre-commit
export const button = style({
  backgroundColor: '#3b82f6',
})

// ✅ Fix
import { vars } from '@/styles/theme.css'
export const button = style({
  backgroundColor: vars.color.primary[500],
})
```

### ❌ Default Exports

```typescript
// ❌ Will fail ESLint
export default function Button() { ... }

// ✅ Fix
export const Button = () => { ... }
```

### ❌ Wrong Import Order

```typescript
// ❌ Will fail ESLint
import * as styles from './Button.css'
import { useState } from 'react'

// ✅ Fix (ESLint --fix will auto-correct)
import { useState } from 'react'
import * as styles from './Button.css'
```

---

## Summary

Following these standards ensures:

- ✅ Consistent code style across the team
- ✅ Type-safe styling with vanilla-extract
- ✅ Better performance (memoization, optimization)
- ✅ Easier code reviews and maintenance
- ✅ Automatic validation (can't commit bad code)
- ✅ Scalable architecture

**Questions?** Review this document or check the validation errors during pre-commit.
