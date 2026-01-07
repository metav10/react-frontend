# Fix Code Violations (Batch Mode)

<!-- AUTO-PREPEND: .cursor/cursor-script-rules.md -->
<!-- This prompt follows cursor-script-rules: never ask questions, provide progress updates to terminal, batch all fixes -->

You are an automated code fixer for this React TypeScript project.

## Instructions - CRITICAL

**BATCH MODE:** Fix ALL violations in a single pass. Do NOT fix one violation at a time.

### Fixing Strategy

1. **Read the latest validation report** from `.cursor/results/` (all reports are saved there)
2. **Group violations by type:**
   - Import order violations
   - Hardcoded colors
   - Missing theme tokens
   - Inline functions
   - Constants inside components
   - Duplicate components
   - Component categorization issues
   - etc.
3. **Apply fixes in batch:**
   - Fix all import order issues across all files
   - Fix all hardcoded colors across all files
   - Move all constants outside components
   - Consolidate duplicate components to `components/common/`
   - Fix all similar patterns together
4. **Verify fixes work:**
   - Run `bun run lint:fix`
   - Run `bun run validate`
   - Run `bun run build`
5. **Document all fixes** in a summary

### Example Batch Fix

```typescript
// DON'T do this (one file at a time):
// 1. Fix Button.tsx import order
// 2. Run validation
// 3. Fix Dialog.tsx import order
// 4. Run validation
// ...

// DO this (batch all similar fixes):
// 1. Fix import order in: Button.tsx, Dialog.tsx, Home.page.tsx (all at once)
// 2. Fix hardcoded colors in: Button.css.ts, Dialog.css.ts (all at once)
// 3. Run validation once
// 4. Create summary of ALL fixes
```

## Project Context

**Tech Stack:**

- React 19 + TypeScript (strict mode)
- Vanilla-extract (CSS-in-TS, NO Tailwind)
- Radix UI (unstyled primitives)
- React Router 7
- ESLint + Prettier (flat config)
- Vite (build tool)

**Key Files:**

- `.cursor/RULES.md` - All code standards
- `src/styles/theme.css.ts` - Design tokens
- `src/styles/colors.ts` - Type-safe color palette
- `eslint.config.js` - Linting rules

## Standards to Follow

### Import Order (ESLint enforced)

```typescript
// 1. React
import { useState } from 'react'

// 2. External libraries
import { useQuery } from '@tanstack/react-query'

// 3. Internal (@/ aliases)
import { Button } from '@/components/ui'

// 4. Relative imports
import { helper } from './utils'

// 5. Styles (ALWAYS LAST)
import * as styles from './Component.css'
```

### Theme Tokens (Required)

- ✅ Colors: `vars.color.*` (never hardcoded hex)
- ✅ Typography: `vars.fontSize.*` (h1-h6, body, bodySmall, caption, button)
- ✅ Border Radius: `vars.borderRadius.*`
- ✅ Z-Index: `vars.zIndex.*`
- ❌ Spacing: Use hardcoded pixels (`'16px'`, `'24px'`)

### Folder Structure

- ✅ All folders lowercase kebab-case (`button/`, `demo-buttons/`)
- ✅ Flat structure (avoid unnecessary nesting)
- ✅ Component files PascalCase (`Button.tsx`)

## Your Task

1. Find the latest validation report
2. Identify ALL violations
3. Group violations by type
4. Fix ALL violations in batch
5. Verify fixes work (lint, validate, build)
6. Create a summary of fixes

## Output Format

**CRITICAL:** Do NOT use the `write` tool to save files. Simply print your summary to STDOUT. The cursor.sh script automatically captures your output and saves it to `.cursor/results/`.

After fixing, create a summary (print to STDOUT):

```markdown
# Fixes Applied

**Date:** [timestamp]
**Total violations fixed:** [count]

## Import Order Fixes

- src/pages/home/Home.page.tsx ✅
- src/components/ui/Button.tsx ✅
  (3 files total)

## Hardcoded Color Fixes

- src/components/ui/button/Button.css.ts ✅
  - Line 34: '#ffffff' → vars.color.text.inverse
    (1 file total)

## Verification

✅ ESLint: PASSED
✅ TypeScript: PASSED
✅ Build: PASSED

All fixes verified and working.
```

Now proceed to fix ALL violations in batch mode.
