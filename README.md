# Merlin Dev Frontend

Welcome to the Merlin Dev Frontend project! This guide will help you understand how this project is structured and how to get the most value out of our development workflow with minimal reading.

## What Makes This Project Different?

This isn't just another React project. We've built a sophisticated system that combines **automated code quality enforcement**, **AI-powered validation**, and **strict architectural patterns** to help you write better code faster. Here's what that means for you:

### The Rules System

At the heart of this project is a comprehensive rules system that ensures code quality and consistency. Think of it as having an experienced senior developer reviewing your code before it even gets committed. The system has three layers:

1. **ESLint with Custom Rules** - Industry-standard linting plus 10+ custom rules we wrote specifically for this project
2. **AI-Powered Deep Validation** - An AI assistant that understands architectural patterns and can catch issues traditional linters miss
3. **Pre-commit Hooks** - Automatic validation before every commit, so bad code never makes it into the repository

The beauty of this system is that it's **proactive, not reactive**. Instead of finding problems during code review, you catch them immediately. Instead of wondering "where should this component go?", the validation tells you exactly where it belongs.

### Why This Matters

When you join a new project, there's usually a steep learning curve. You spend days reading documentation, looking at existing code, and still making mistakes that get caught in code review. This project is different:

- **Immediate Feedback**: Make a mistake and you'll know within seconds, with specific guidance on how to fix it
- **Learn by Doing**: The validation system teaches you the patterns as you code
- **Zero Ambiguity**: No more "I think this goes here" - the rules tell you exactly where everything belongs
- **Fast Onboarding**: You can be productive on day one because the system guides you

## Quick Start

### Installation

```bash
# Install dependencies
bun install

# Start development server
bun run dev
```

### Essential Commands

```bash
# Development
bun run dev                    # Start dev server (http://localhost:5173)
bun run build                  # Build for production
bun run preview                # Preview production build

# Code Quality (Manual)
bun run lint                   # Check for linting errors
bun run lint:fix               # Auto-fix linting errors
bun run format                 # Format all files with Prettier
bun run type-check             # Check TypeScript types
bun run validate               # Run all checks (lint + format + types)

# AI-Powered Validation (Automated)
bun run cursor:validate        # Deep validation by AI
bun run cursor:validate:fix    # AI auto-fix in batch mode
bun run cursor:validate:cleanup # Clean old validation reports
```

The commands are split into two categories:

- **Manual commands** (`lint`, `format`, etc.) are traditional tools you run yourself
- **AI commands** (`cursor:validate`, etc.) leverage AI to catch deeper architectural issues

## Tech Stack

Understanding the tech stack helps you know what tools are at your disposal:

- **React 19** - Latest React with modern features (no legacy patterns)
- **TypeScript** (strict mode) - Type safety throughout, catching errors at compile time
- **Vanilla Extract** - CSS-in-TypeScript with type-safe styles (not Tailwind)
- **Base UI** - Headless, accessible UI primitives from MUI team (unstyled components)
- **Lucide React** - Modern, tree-shakeable icon library (1000+ icons)
- **React Router 7** - Modern routing with data loading
- **Vite** - Lightning-fast build tool and dev server
- **Bun** - Fast JavaScript runtime and package manager

### Centralized External Components

All external UI components and libraries are imported from a single file (`src/lib/external-components.ts`), making it easy to:

- **Swap libraries** - Replace Base UI with another library by editing one file
- **Maintain consistency** - Single source of truth for external dependencies
- **Improve tree-shaking** - Better bundle optimization
- **Simplify upgrades** - Update library versions in one place

### Why Vanilla Extract Instead of Tailwind?

You might notice we use Vanilla Extract instead of Tailwind CSS. This is intentional:

- **Type Safety**: Your styles are type-checked just like your TypeScript code
- **Design Tokens**: Centralized theme with enforced color palette, typography, and spacing
- **Performance**: Styles are extracted at build time, no runtime overhead
- **Colocation**: Component styles live right next to the component code
- **No Class Name Hell**: Use JavaScript objects and recipes instead of long className strings

## Flexibility: You're Not Locked In

While we've chosen specific technologies for this project, **you're not locked into them**. The real value of this setup is the **structure, patterns, and validation system** - not the specific libraries.

Want to swap Vanilla Extract for Tailwind? Replace Radix UI with Material-UI? Use a different state management library? **You can!**

### Centralized External Components Pattern

This project uses a **centralized import pattern** for all external libraries. Instead of importing directly from packages, you import from `@/lib/external-components`:

```typescript
// ❌ DON'T do this
import { Link } from 'react-router-dom'
import * as Dialog from '@base-ui-components/react/Dialog'

// ✅ DO this
import { Link, DialogRoot, DialogBackdrop } from '@/lib/external-components'
```

**Benefits:**

- **Easy library swaps** - Change Base UI to another library by editing one file
- **Verified compatibility** - Ensures all imports work correctly with the library's API
- **Consistent APIs** - Wrapper components maintain the same interface
- **Better imports** - Clean, organized imports across the codebase
- **Tree-shaking** - Re-exports enable better dead code elimination

### How to Safely Modify the Tech Stack

The key is to preserve the architectural patterns while swapping the implementation. Here's how to do it with AI assistance:

**1. Use this prompt in Cursor (or any AI assistant):**

```
I want to modify the current project. Please:

1. Read and understand the structure from:
   - README.md (project overview and patterns)
   - AI_README.md (technical structure)
   - .cursor/RULES.md (architectural rules)

2. Understand the current patterns:
   - Component organization (ui/common/features/layouts)
   - File naming conventions
   - Colocated styles approach
   - Import/export patterns
   - Centralized external components
   - Validation system

3. Perform the following technology changes:
   - [List your changes, e.g., "Replace Vanilla Extract with Tailwind CSS"]
   - [e.g., "Replace Base UI with Material-UI"]
   - [e.g., "Add Redux for state management"]

4. Update the affected files while preserving:
   - Folder structure and naming conventions
   - Component organization patterns
   - Import order rules
   - Centralized external components pattern
   - The validation system approach

5. Update these core documentation files to reflect the changes:
   - README.md (tech stack section and examples)
   - AI_README.md (styling patterns and templates)
   - .cursor/RULES.md (styling standards section)
   - .eslint/CUSTOM_RULES_SUMMARY.md (if ESLint rules need updates)
   - src/lib/external-components.ts (update exports)

6. Provide a migration guide for existing components.
```

**2. Review the AI's proposed changes** before applying them

**3. Test thoroughly:**

```bash
bun run lint
bun run type-check
bun run build
bun run dev
```

**4. Update your custom ESLint rules** if needed (in `.eslint/rules/`)

### Library Migration Validation Checklist

When migrating to a new UI library or external dependency, **always verify the library's actual API** before implementing:

#### Pre-Migration Steps:

1. **Read Official Documentation**
   - Visit the library's official documentation website
   - Focus on the specific components/features you're migrating
   - Look for "Getting Started" and "API Reference" sections
   - Check for migration guides if available

2. **Verify Package Exports**

   ```bash
   # Check what's actually exported from the package
   node -e "const pkg = require('package-name'); console.log(Object.keys(pkg))"

   # For TypeScript, check the .d.ts files
   cat node_modules/package-name/dist/index.d.ts
   ```

3. **Test Import Patterns**
   - Create a test file to verify imports work
   - Check if components are exported as namespace or named exports
   - Verify type exports are separate from runtime exports
   - Test with TypeScript's `verbatimModuleSyntax` if enabled

4. **Compare API Differences**
   - Document prop name changes (e.g., `open` vs `isOpen`)
   - Note structural changes (e.g., `Dialog.Root` vs `Dialog`)
   - Identify new required props or removed props
   - Check for behavior changes (modal, animations, etc.)

#### Example: Base UI Dialog Migration

When we migrated from Radix UI to Base UI Dialog, we discovered:

```typescript
// ❌ WRONG - This doesn't work with Base UI
import { Dialog, DialogBackdrop } from '@base-ui/react/dialog'

// ✅ CORRECT - Base UI exports Dialog as a namespace
import { Dialog } from '@base-ui/react/dialog'
// Then use: Dialog.Root, Dialog.Backdrop, Dialog.Popup, etc.

// ✅ BEST - Re-export in external-components.ts for consistency
import { Dialog } from '@base-ui/react/dialog'
export const DialogRoot = Dialog.Root
export const DialogBackdrop = Dialog.Backdrop
// ... etc
```

**Key Differences Found:**

- Base UI uses `Dialog.Root` instead of `Dialog`
- Base UI uses `Dialog.Popup` instead of `DialogContent`
- Base UI requires `Dialog.Portal` for proper rendering
- Type exports are separate from runtime exports

#### Post-Migration Validation:

1. **Run All Checks**

   ```bash
   bun run lint          # Check for linting errors
   bun run type-check    # Verify TypeScript types
   bun run build         # Ensure production build works
   bun run dev           # Test in development mode
   ```

2. **Run AI Validation Fix Loop**

   ```bash
   # Runs cursor:validate:fix twice automatically
   bun run cursor:fix

   # If still showing errors, run again until clean
   bun run cursor:fix
   # Repeat until output shows "No errors found"
   ```

   **Why loop?** The AI fix may introduce new issues or only fix some problems. The `cursor:fix` command runs the validation twice automatically, but you may need to run it multiple times until validation is completely clean.

3. **Manual Testing**
   - Test all interactive features (open, close, animations)
   - Verify keyboard navigation (Escape, Tab, etc.)
   - Check accessibility (screen reader, focus management)
   - Test edge cases (nested dialogs, rapid open/close, etc.)

4. **Update Documentation**
   - Update `src/lib/external-components.ts` with correct imports
   - Document any API differences in comments
   - Update README.md with migration notes
   - Update AI_README.md with new patterns
   - Update .cursor/RULES.md if architectural changes needed

#### Common Migration Pitfalls:

- ❌ Assuming the new library has the same API as the old one
- ❌ Not checking TypeScript type exports vs runtime exports
- ❌ Forgetting to test with `verbatimModuleSyntax` enabled
- ❌ Not reading the official documentation thoroughly
- ❌ Skipping manual testing of interactive features
- ❌ Not updating wrapper components to match new API

**Remember**: Always verify the library's actual implementation, not assumptions based on the previous library!

### What Should Stay the Same

Even when changing technologies, try to preserve these core principles:

- ✅ **Folder structure** - The component organization (ui/common/features/layouts) is technology-agnostic
- ✅ **Naming conventions** - PascalCase for components, kebab-case for folders
- ✅ **Colocated styles** - Keep styles next to components, regardless of technology
- ✅ **No default exports** - Named exports work with any framework
- ✅ **Import order** - React → External → Internal → Relative → Styles
- ✅ **Theme tokens** - Centralized design system (adapt to your chosen styling solution)
- ✅ **Component extraction rules** - Extract at >15 lines, extract duplicates
- ✅ **PATHS constant** - Centralized routes prevent typos
- ✅ **Validation approach** - Pre-commit hooks and linting (adapt rules to your stack)

### Example: We Already Did This!

This project originally used **Radix UI** and has been migrated to **Base UI** while preserving all patterns:

**What Changed:**

1. ✅ Replaced Radix UI packages with Base UI in `package.json`
2. ✅ Created `src/lib/external-components.ts` for centralized imports
3. ✅ Updated Dialog component to use Base UI primitives
4. ✅ Changed all imports to use centralized file
5. ✅ Updated documentation (this file!)

**What Stayed the Same:**

- ✅ Component organization (ui/common/features/layouts)
- ✅ File naming conventions
- ✅ Colocated styles approach
- ✅ Dialog component's public API
- ✅ All existing code that uses Dialog still works

This is a perfect example of swapping technology while preserving architecture.

### Example: Switching to Material UI

If you wanted to switch from Base UI to Material UI, you'd:

1. Update `src/lib/external-components.ts` to re-export Material UI components
2. Update wrapper components in `src/components/ui/` to use Material UI primitives
3. Keep the component organization exactly the same
4. Keep the public APIs of your components unchanged
5. Update styling to work with Material UI's approach
6. Update documentation to reflect Material UI patterns

The **structure** stays, the **implementation** changes.

### Why This Approach Works

The validation system and architectural patterns are **technology-agnostic**. They're about:

- Where files go (not what's in them)
- How components are organized (not which library they use)
- Consistent naming (not specific syntax)
- Code quality principles (not specific tools)

So feel free to customize - just **preserve the patterns** that make this project maintainable and scalable.

## Project Structure

The project follows a strict folder structure designed to scale. Here's what you need to know:

```
src/
├── components/           # Reusable components (4 categories)
│   ├── ui/              # UI primitives (Button, Input, Dialog)
│   ├── common/          # Shared across pages (FeatureList, StatsCard)
│   ├── features/        # Domain-specific (UserProfile, ProductCard)
│   └── layouts/         # Layout components (Navigation, Header, Footer)
├── pages/               # Page components with colocated sections
│   └── [page-name]/     # Each page in its own folder
│       ├── [Page].page.tsx          # Main page component
│       ├── [Page].page.css.ts       # Page styles
│       └── [section-name]/          # Page sections (flat structure)
│           ├── [Section].tsx
│           ├── [Section].css.ts
│           └── index.ts
├── hooks/               # Reusable custom React hooks
├── lib/                 # Utilities and helpers
├── constants/           # Global constants (especially PATHS)
├── styles/              # Global styles ONLY
│   ├── theme.css.ts     # Design tokens (colors, typography, spacing)
│   ├── colors.ts        # Type-safe color palette
│   ├── sprinkles.css.ts # Utility class system
│   └── global.css.ts    # Global styles and CSS reset
└── types/               # TypeScript type definitions
```

### The Four Component Categories

Understanding where to put components is crucial. Here's the decision tree:

1. **`components/ui/`** - Is it a reusable UI primitive?
   - Examples: Button, Input, Dialog, Select, Checkbox, Tooltip
   - Rule: If it could be in a component library, it goes here

2. **`components/layouts/`** - Is it a layout component?
   - Examples: Navigation, Header, Footer, Sidebar
   - Rule: If it structures the page layout, it goes here

3. **`components/common/`** - Is it used across multiple pages?
   - Examples: FeatureList, StatsCard, Testimonial, SocialLinks
   - Rule: If you find the same component in 2+ pages, move it here

4. **`components/features/`** - Is it domain/feature-specific?
   - Examples: UserProfile, ProductCard, OrderSummary
   - Rule: If it's about a specific domain concept, it goes here

5. **`pages/[page]/[section]/`** - Is it page-specific?
   - Examples: HomeHero, AboutTeamSection, CheckoutSummary
   - Rule: If it's only used in one page, keep it there

### File Naming Conventions

We use different naming conventions for different file types:

- **Components**: `PascalCase.tsx` (e.g., `Button.tsx`, `UserProfile.tsx`)
- **Pages**: `PascalCase.page.tsx` (e.g., `Home.page.tsx`, `About.page.tsx`)
- **Styles**: `ComponentName.css.ts` (e.g., `Button.css.ts`, `Home.page.css.ts`)
- **Hooks**: `useCamelCase.ts` (e.g., `useAuth.ts`, `useLocalStorage.ts`)
- **Utils**: `camelCase.ts` (e.g., `formatDate.ts`, `apiClient.ts`)
- **Folders**: `lowercase-kebab-case/` (e.g., `demo-buttons/`, `user-profile/`)

## The Rules System Explained

This is where the magic happens. The rules system is your safety net and your guide.

### Where Are the Rules?

All rules are documented in **`.cursor/RULES.md`** - this is your source of truth. It covers:

- Folder structure requirements
- Component patterns and when to extract
- Naming conventions
- Import/export patterns
- TypeScript standards
- React best practices
- Vanilla Extract styling standards

**You should read this file**, but you don't need to memorize it. The automated validation will remind you when you break a rule.

### Custom ESLint Rules

We've written 10+ custom ESLint rules that enforce our standards. These are documented in **`.eslint/CUSTOM_RULES_SUMMARY.md`** and include:

- **no-inline-styles** - Forces you to use `.css.ts` files instead of inline styles
- **no-hardcoded-colors** - Ensures you use theme tokens for colors
- **require-paths-constant** - Makes you use the PATHS constant for routes
- **component-max-lines** - Warns when components exceed 250 lines
- **require-colocated-styles** - Ensures styles are in the same folder as components
- **no-css-files** - Blocks `.css`, `.scss` files (only `.css.ts` allowed)
- **file-naming-convention** - Enforces proper naming patterns

These rules run automatically on every file save and during pre-commit.

### AI-Powered Validation

The custom ESLint rules catch syntax and pattern issues, but some architectural decisions need deeper understanding. That's where AI validation comes in:

```bash
# Run AI validation
bun run cursor:validate
```

This command sends your code to an AI assistant that:

- Understands the architectural patterns in `.cursor/RULES.md`
- Identifies components that should be extracted
- Finds duplicate components across pages that should be consolidated
- Checks if components are in the right category (ui vs common vs features)
- Validates proper use of design tokens
- Provides specific, actionable fix suggestions

The validation results are saved to `.cursor/results/` with timestamps, so you can review them later.

### Auto-Fix with AI

Even better, the AI can fix issues automatically:

```bash
# AI auto-fix in batch mode
bun run cursor:validate:fix
```

This runs the same AI validation, but instead of just reporting issues, it fixes them in batch. It will:

- Fix import order across multiple files
- Replace hardcoded colors with theme tokens
- Extract components that should be separate
- Move components to the correct category
- Update all import statements

After running auto-fix, review the changes and test your app to make sure everything still works.

### The cursor.sh Script

You might be wondering how this AI validation works. The magic is in `scripts/cursor.sh`, which:

1. Takes a prompt file (like `.cursor/prompts/validate-code.md`)
2. Combines it with cursor script rules (`.cursor/cursor-script-rules.md`)
3. Runs the AI with your entire codebase as context
4. Saves the results to `.cursor/results/` with timestamps
5. Keeps the most recent report and one previous report for comparison

This means you get **consistent, reproducible validation** that follows documented rules.

## How to Use the PATHS Constant

One of the most common sources of bugs in React apps is typos in route paths. We solve this with a centralized PATHS constant.

### Location

All route paths are defined in `src/constants/paths.ts`:

```typescript
export const PATHS = {
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',
  // Add more paths here
} as const
```

### Usage

Always use the PATHS constant instead of hardcoded strings, and import routing components from the centralized file:

```typescript
// ❌ DON'T do this
import { Link } from 'react-router-dom'
<Link to="/about">About</Link>
<Route path="/about" element={<About />} />
navigate('/about')

// ✅ DO this
import { PATHS } from '@/constants/paths'
import { Link } from '@/lib/external-components'

<Link to={PATHS.ABOUT}>About</Link>
<Route path={PATHS.ABOUT} element={<About />} />
navigate(PATHS.ABOUT)
```

### Benefits

- **Single Source of Truth**: Change a path once, it updates everywhere
- **Type Safety**: TypeScript autocomplete for all paths
- **No Typos**: Impossible to mistype a path
- **Easy Refactoring**: Rename `/about` to `/about-us` in one place

The `require-paths-constant` ESLint rule will warn you if you use hardcoded paths.

## Styling with Vanilla Extract

Vanilla Extract is different from what you might be used to. Here's what you need to know:

### Theme Tokens

All visual properties come from the theme (`src/styles/theme.css.ts`). You must use:

- **Colors**: `vars.color.*` (never hardcoded hex values)
- **Typography**: `vars.fontSize.*` (h1, h2, body, button, etc.)
- **Border Radius**: `vars.borderRadius.*` (sm, md, lg, full)
- **Z-Index**: `vars.zIndex.*` (dropdown, modal, tooltip, etc.)

The only exception is **spacing** - you can use hardcoded pixel values like `'16px'`, `'24px'`.

### Creating Component Styles

Every component with styles needs a colocated `.css.ts` file:

```typescript
// Button.css.ts
import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { vars } from '@/styles/theme.css'

// Simple style
export const container = style({
  padding: '16px',
  backgroundColor: vars.color.background.primary,
})

// Recipe with variants
export const button = recipe({
  base: {
    padding: '12px 24px',
    borderRadius: vars.borderRadius.md,
    fontSize: vars.fontSize.button,
    cursor: 'pointer',
  },
  variants: {
    variant: {
      primary: { backgroundColor: vars.color.primary[500] },
      secondary: { backgroundColor: vars.color.secondary[500] },
    },
    size: {
      sm: { padding: '8px 16px' },
      md: { padding: '12px 24px' },
      lg: { padding: '16px 32px' },
    },
  },
})
```

### Using Styles in Components

```typescript
// Button.tsx
import * as styles from './Button.css'

export const Button = ({ variant, size, children }) => {
  return (
    <button className={styles.button({ variant, size })}>
      {children}
    </button>
  )
}
```

### No Inline Styles

Never use inline styles - they're blocked by ESLint:

```typescript
// ❌ This will fail validation
<div style={{ display: 'flex', padding: '16px' }}>

// ✅ Do this instead
import { sprinkles } from '@/styles/sprinkles.css'
<div className={sprinkles({ display: 'flex', padding: 4 })}>

// ✅ Or create a proper style
import * as styles from './Component.css'
<div className={styles.container}>
```

## Pre-Commit Hooks

Every time you commit, the following happens automatically:

1. **Lint-staged** runs on staged files:
   - ESLint checks and auto-fixes where possible
   - Prettier formats all code
2. **Custom validation** runs (folder structure, naming, etc.)
3. If anything fails, the commit is blocked and you get specific error messages

This means **bad code never makes it into the repository**.

### If Pre-Commit Fails

Don't panic! The error messages tell you exactly what's wrong. Usually you can fix it with:

```bash
# Auto-fix most issues
bun run lint:fix
bun run format

# Re-check
bun run validate

# Try committing again
git commit -m "your message"
```

For more complex issues (like component extraction), run the AI auto-fix:

```bash
bun run cursor:validate:fix
```

## Common Patterns and Examples

### Creating a New Page

```bash
# 1. Create page folder (lowercase-kebab-case)
mkdir -p src/pages/my-page

# 2. Create page files
touch src/pages/my-page/MyPage.page.tsx
touch src/pages/my-page/MyPage.page.css.ts
touch src/pages/my-page/index.ts
```

```typescript
// MyPage.page.tsx
import * as styles from './MyPage.page.css'

export const MyPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Page</h1>
    </div>
  )
}

// MyPage.page.css.ts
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
export { MyPage } from './MyPage.page'
```

```typescript
// Add to src/constants/paths.ts
export const PATHS = {
  // ... existing paths
  MY_PAGE: '/my-page',
} as const

// Add route in App.tsx or router config
<Route path={PATHS.MY_PAGE} element={<MyPage />} />
```

### Creating a Reusable Component

```bash
# 1. Decide category (ui/common/features/layouts)
# For this example, a UI component

# 2. Create component folder
mkdir -p src/components/ui/my-component

# 3. Create files
touch src/components/ui/my-component/MyComponent.tsx
touch src/components/ui/my-component/MyComponent.css.ts
touch src/components/ui/my-component/index.ts
```

```typescript
// MyComponent.tsx
import * as styles from './MyComponent.css'

type MyComponentProps = {
  title: string
  variant?: 'primary' | 'secondary'
}

export const MyComponent = ({
  title,
  variant = 'primary'
}: MyComponentProps) => {
  return (
    <div className={styles.container({ variant })}>
      {title}
    </div>
  )
}

export type { MyComponentProps }

// MyComponent.css.ts
import { recipe } from '@vanilla-extract/recipes'
import { vars } from '@/styles/theme.css'

export const container = recipe({
  base: {
    padding: '16px',
    borderRadius: vars.borderRadius.md,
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
  },
})

// index.ts
export { MyComponent, type MyComponentProps } from './MyComponent'

// Add to src/components/ui/index.ts
export { MyComponent, type MyComponentProps } from './my-component'
```

### Extracting a Component from a Page

If your page is getting too long (> 250 lines), or you have a logical section that's > 15 lines of JSX:

```bash
# Create section folder (in page directory, flat structure)
mkdir -p src/pages/home/my-section
touch src/pages/home/my-section/MySection.tsx
touch src/pages/home/my-section/MySection.css.ts
touch src/pages/home/my-section/index.ts
```

```typescript
// MySection.tsx
import * as styles from './MySection.css'

export const MySection = () => {
  return (
    <section className={styles.section}>
      {/* Section content */}
    </section>
  )
}

// index.ts
export { MySection } from './MySection'

// Use in Home.page.tsx
import { MySection } from './my-section'

export const Home = () => {
  return (
    <div>
      <MySection />
      {/* Other sections */}
    </div>
  )
}
```

## Tips for Success

1. **Read `.cursor/RULES.md`** - Spend 15 minutes reading the full rules. It will save you hours.

2. **Trust the Validation** - When validation tells you something is wrong, it's usually right. Don't fight it.

3. **Use AI Auto-Fix** - Don't waste time fixing repetitive issues. Let AI do it in batch.

4. **Run Validation Before Committing** - Catch issues before pre-commit:

   ```bash
   bun run validate          # Quick check
   bun run cursor:validate   # Deep check
   ```

5. **Check Validation History** - Look at `.cursor/results/` to see what issues were found and fixed previously.

6. **Component Placement** - When in doubt about where a component goes, ask: "Is it used in multiple pages?" If yes → `common/`. If no → keep it in `pages/[page]/`.

7. **Use Barrel Exports** - Always import from `index.ts` files for cleaner imports:

   ```typescript
   // ✅ Good
   import { Button } from '@/components/ui'

   // ❌ Less clean
   import { Button } from '@/components/ui/button/Button'
   ```

8. **Named Exports Only** - Never use `export default`. ESLint will block it.

9. **Styles Always Last** - Import order matters. Styles go at the bottom of imports.

10. **Constants Outside Components** - Never define arrays/objects inside component functions. Move them outside.

## Getting Help

- **Rules Documentation**: `.cursor/RULES.md` - Complete rules reference
- **Custom ESLint Rules**: `.eslint/CUSTOM_RULES_SUMMARY.md` - Explanation of custom rules
- **Validation Results**: `.cursor/results/` - See what issues were found
- **Example Code**: Browse `src/components/` and `src/pages/` for patterns

## Summary

This project is designed to help you write high-quality code quickly. The rules system might seem strict at first, but it's there to guide you, not slow you down. Once you understand the patterns, you'll find yourself being more productive because you're not wondering "how should I structure this?" - the system tells you.

Key takeaways:

- **Read `.cursor/RULES.md`** for the complete picture
- **Run validation frequently** to catch issues early
- **Use AI auto-fix** for batch corrections
- **Trust the system** - it's there to help you succeed

Happy coding! 🚀
