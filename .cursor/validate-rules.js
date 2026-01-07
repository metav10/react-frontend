#!/usr/bin/env node

/**
 * Code Standards Validation Script
 * 
 * This script validates code against the standards defined in .cursor/RULES.md
 * It runs automatically as part of the pre-commit hook via Husky.
 */

import { readFileSync, existsSync } from 'fs'
import { execSync } from 'child_process'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const errors = []
const warnings = []

// Get staged files
function getStagedFiles() {
  try {
    const output = execSync('git diff --cached --name-only --diff-filter=ACM', {
      encoding: 'utf-8',
    })
    return output
      .split('\n')
      .filter(Boolean)
      .filter(file => file.startsWith('src/'))
  } catch {
    return []
  }
}

// Check for inline styles in JSX
function checkInlineStyles(filePath, content) {
  const inlineStyleRegex = /style=\{\{/g
  const matches = content.match(inlineStyleRegex)
  
  if (matches) {
    errors.push(
      `❌ ${filePath}: Inline styles detected (${matches.length} occurrence${matches.length > 1 ? 's' : ''}). Use vanilla-extract classes or sprinkles instead.`
    )
  }
}

// Check for forbidden CSS file extensions
function checkForbiddenStyleFiles(filePath) {
  if (/\.(css|scss|sass|less)$/.test(filePath) && !filePath.endsWith('.css.ts')) {
    errors.push(
      `❌ ${filePath}: Only .css.ts files allowed. Convert to vanilla-extract.`
    )
  }
}

// Check for hardcoded colors in .css.ts files
function checkHardcodedColors(filePath, content) {
  if (!filePath.endsWith('.css.ts')) return
  
  // Skip theme.css.ts and colors.ts (they define the colors)
  if (filePath.includes('theme.css.ts') || filePath.includes('colors.ts')) return
  
  const lines = content.split('\n')
  const violations = []
  
  // Check for hex colors
  const hexColorRegex = /#[0-9a-f]{3,8}\b/gi
  const hexMatches = content.match(hexColorRegex)
  
  if (hexMatches) {
    const actualHexMatches = hexMatches.filter(hex => {
      return lines.some(line => {
        return line.includes(hex) && !line.trim().startsWith('//')
      })
    })
    
    if (actualHexMatches.length > 0) {
      violations.push(...actualHexMatches.map(m => `hex: ${m}`))
    }
  }
  
  // Check for rgb/rgba colors
  const rgbRegex = /rgba?\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\)/gi
  const rgbMatches = content.match(rgbRegex)
  
  if (rgbMatches) {
    const actualRgbMatches = rgbMatches.filter(rgb => {
      return lines.some(line => {
        return line.includes(rgb) && !line.trim().startsWith('//')
      })
    })
    
    if (actualRgbMatches.length > 0) {
      violations.push(...actualRgbMatches.map(m => `rgb: ${m}`))
    }
  }
  
  // Check for hsl/hsla colors
  const hslRegex = /hsla?\s*\(\s*\d+\s*,\s*[\d.]+%\s*,\s*[\d.]+%\s*(?:,\s*[\d.]+\s*)?\)/gi
  const hslMatches = content.match(hslRegex)
  
  if (hslMatches) {
    const actualHslMatches = hslMatches.filter(hsl => {
      return lines.some(line => {
        return line.includes(hsl) && !line.trim().startsWith('//')
      })
    })
    
    if (actualHslMatches.length > 0) {
      violations.push(...actualHslMatches.map(m => `hsl: ${m}`))
    }
  }
  
  if (violations.length > 0) {
    errors.push(
      `❌ ${filePath}: Hardcoded color(s) detected: ${violations.join(', ')}. Use theme vars instead (vars.color.* or vars.color.overlay.*).`
    )
  }
}

// Check for default exports
function checkDefaultExports(filePath, content) {
  if (!filePath.match(/\.(ts|tsx|js|jsx)$/)) return
  
  // Skip main.tsx and vite.config.ts (they need default exports)
  if (filePath.includes('main.tsx') || filePath.includes('vite.config')) return
  
  const defaultExportRegex = /export\s+default\s+/
  
  if (defaultExportRegex.test(content)) {
    errors.push(
      `❌ ${filePath}: Default export detected. Use named exports only.`
    )
  }
}

// Check component file naming
function checkComponentNaming(filePath) {
  // Check components/ and pages/ directories
  if (!filePath.includes('/components/') && !filePath.includes('/pages/')) return
  if (!filePath.match(/\.(tsx|jsx)$/)) return
  
  const fileName = filePath.split('/').pop()
  
  // Skip index files and .page.tsx files (they have different naming conventions)
  if (fileName === 'index.ts' || fileName === 'index.tsx' || fileName.endsWith('.page.tsx')) {
    return
  }
  
  // Extract component name (before .tsx or .jsx)
  const componentName = fileName.replace(/\.(tsx|jsx)$/, '')
  
  // Check if PascalCase
  if (!/^[A-Z][a-zA-Z0-9]*$/.test(componentName)) {
    errors.push(
      `❌ ${filePath}: Component files must be PascalCase (e.g., ${componentName.charAt(0).toUpperCase() + componentName.slice(1)}.tsx)`
    )
  }
}

// Check hook file naming
function checkHookNaming(filePath) {
  if (!filePath.includes('/hooks/')) return
  if (!filePath.match(/\.(ts|tsx)$/)) return
  
  const fileName = filePath.split('/').pop().replace(/\.(ts|tsx)$/, '')
  
  // Check if starts with 'use' and is camelCase
  if (!/^use[A-Z][a-zA-Z0-9]*$/.test(fileName)) {
    errors.push(
      `❌ ${filePath}: Hook files must start with 'use' and be camelCase (e.g., useMyHook.ts)`
    )
  }
}

// Check for TODO/FIXME comments
function checkTodoComments(filePath, content) {
  const todoRegex = /\/\/\s*(TODO|FIXME)/gi
  const matches = content.match(todoRegex)
  
  if (matches) {
    warnings.push(
      `⚠️  ${filePath}: Contains ${matches.length} TODO/FIXME comment${matches.length > 1 ? 's' : ''}. Consider addressing before commit.`
    )
  }
}

// Check vanilla-extract file location
function checkVanillaExtractLocation(filePath) {
  if (!filePath.endsWith('.css.ts')) return
  
  const isInGlobalStyles = filePath.match(/^src\/styles\/(theme|sprinkles|global)\.css\.ts$/)
  const isInPages = filePath.includes('/pages/')
  const isColocatedWithComponent = filePath.includes('/components/') && filePath.split('/').slice(-2, -1)[0] !== 'components'
  
  if (!isInGlobalStyles && !isColocatedWithComponent && !isInPages) {
    errors.push(
      `❌ ${filePath}: .css.ts files must be either global styles (src/styles/theme|sprinkles|global.css.ts), colocated with components (src/components/ui/button/Button.css.ts), or in pages/.`
    )
  }
  
  // Check that component styles are colocated (not in src/styles/recipes/)
  if (filePath.includes('/styles/recipes/')) {
    errors.push(
      `❌ ${filePath}: Component styles must be colocated with components, not in src/styles/recipes/. Move to component folder (e.g., src/components/ui/button/Button.css.ts)`
    )
  }
}

// Check for files in src/ root (should only have main.tsx, App.tsx, App.css.ts)
function checkSrcRootFiles(filePath) {
  const srcRootPattern = /^src\/[^/]+$/
  if (!srcRootPattern.test(filePath)) return
  
  const allowedRootFiles = ['src/main.tsx', 'src/App.tsx', 'src/App.css.ts']
  if (!allowedRootFiles.includes(filePath)) {
    errors.push(
      `❌ ${filePath}: Only main.tsx, App.tsx, and App.css.ts are allowed in src/ root. Move to appropriate subdirectory (components/, pages/, hooks/, etc.)`
    )
  }
}

// Main validation
function validate() {
  const stagedFiles = getStagedFiles()
  
  if (stagedFiles.length === 0) {
    console.log('✅ No files to validate')
    return true
  }
  
  console.log(`\n🔍 Validating ${stagedFiles.length} file(s)...\n`)
  
  for (const filePath of stagedFiles) {
    const fullPath = join(process.cwd(), filePath)
    
    if (!existsSync(fullPath)) continue
    
    const content = readFileSync(fullPath, 'utf-8')
    
    // Run checks
    checkForbiddenStyleFiles(filePath)
    checkInlineStyles(filePath, content)
    checkHardcodedColors(filePath, content)
    checkDefaultExports(filePath, content)
    checkComponentNaming(filePath)
    checkHookNaming(filePath)
    checkTodoComments(filePath, content)
    checkVanillaExtractLocation(filePath)
    checkSrcRootFiles(filePath)
  }
  
  // Display results
  if (warnings.length > 0) {
    console.log('⚠️  WARNINGS:\n')
    warnings.forEach(warning => console.log(`  ${warning}`))
    console.log()
  }
  
  if (errors.length > 0) {
    console.log('❌ VALIDATION FAILED:\n')
    errors.forEach(error => console.log(`  ${error}`))
    console.log()
    console.log('📖 Please fix the errors above. See .cursor/RULES.md for guidelines.\n')
    return false
  }
  
  console.log('✅ All validation checks passed!\n')
  return true
}

// Run validation
const success = validate()
process.exit(success ? 0 : 1)

