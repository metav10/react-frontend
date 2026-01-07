#!/usr/bin/env node
/**
 * Check for extractable component sections in page files
 * 
 * Detects JSX blocks that should be extracted into separate components:
 * - Semantic groupings (feature lists, stats sections, etc.)
 * - Blocks > 10 lines with clear purpose
 * - Repeated structures
 */

import fs from 'fs'
import path from 'path'

const warnings = []

// Patterns that suggest a component should be extracted
const EXTRACTABLE_PATTERNS = [
  {
    name: 'Feature List',
    pattern: /<div[^>]*className=\{styles\.feature(List|s|Section)/i,
    minLines: 8,
    suggestion: 'FeatureList component'
  },
  {
    name: 'Stats Section',
    pattern: /<div[^>]*className=\{styles\.stat(s|Section)/i,
    minLines: 10,
    suggestion: 'StatsSection component'
  },
  {
    name: 'Card List',
    pattern: /<div[^>]*className=\{styles\.(card|item)List/i,
    minLines: 12,
    suggestion: 'CardList or ItemList component'
  },
  {
    name: 'Testimonial Section',
    pattern: /<div[^>]*className=\{styles\.testimonial/i,
    minLines: 10,
    suggestion: 'TestimonialSection component'
  },
  {
    name: 'Hero Section',
    pattern: /<(section|div)[^>]*className=\{styles\.hero/i,
    minLines: 15,
    suggestion: 'HeroSection component'
  }
]

function analyzePageFile(filePath, content) {
  const lines = content.split('\n')
  
  // Only check page files
  if (!filePath.endsWith('.page.tsx') && !filePath.endsWith('.page.jsx')) {
    return
  }
  
  // Find JSX blocks that match patterns
  for (const pattern of EXTRACTABLE_PATTERNS) {
    const matches = content.matchAll(new RegExp(pattern.pattern.source, 'gi'))
    
    for (const match of matches) {
      const matchIndex = match.index
      const startLine = content.substring(0, matchIndex).split('\n').length
      
      // Find the closing tag
      let depth = 0
      let endLine = startLine
      let inTag = false
      
      for (let i = startLine - 1; i < lines.length; i++) {
        const line = lines[i]
        
        // Count opening tags
        const openTags = (line.match(/<[^/][^>]*>/g) || []).length
        // Count self-closing tags
        const selfClosingTags = (line.match(/<[^>]*\/>/g) || []).length
        // Count closing tags
        const closeTags = (line.match(/<\/[^>]*>/g) || []).length
        
        depth += openTags - selfClosingTags - closeTags
        
        if (i >= startLine - 1) {
          endLine = i + 1
          if (depth === 0 && i > startLine - 1) {
            break
          }
        }
        
        // Safety: don't check more than 100 lines
        if (i - startLine > 100) break
      }
      
      const blockLineCount = endLine - startLine + 1
      
      if (blockLineCount >= pattern.minLines) {
        warnings.push(
          `⚠️  ${filePath}:${startLine}-${endLine}: ${pattern.name} detected (${blockLineCount} lines). Consider extracting to ${pattern.suggestion}.`
        )
      }
    }
  }
  
  // Also check for generic large JSX blocks with semantic class names
  const semanticClassPattern = /<div[^>]*className=\{styles\.([a-zA-Z]+)(List|Section|Card|Grid|Container|Wrapper|Group)\}/gi
  const semanticMatches = content.matchAll(semanticClassPattern)
  
  for (const match of semanticMatches) {
    const className = match[1] + match[2]
    const matchIndex = match.index
    const startLine = content.substring(0, matchIndex).split('\n').length
    
    // Simple heuristic: if this div has multiple children or spans many lines
    const nextLines = lines.slice(startLine, startLine + 30).join('\n')
    const childrenCount = (nextLines.match(/<[^/][^>]*>/g) || []).length
    
    if (childrenCount > 5) {
      // Find end line
      let depth = 0
      let endLine = startLine
      
      for (let i = startLine - 1; i < Math.min(lines.length, startLine + 50); i++) {
        const line = lines[i]
        const openTags = (line.match(/<[^/][^>]*>/g) || []).length
        const selfClosingTags = (line.match(/<[^>]*\/>/g) || []).length
        const closeTags = (line.match(/<\/[^>]*>/g) || []).length
        
        depth += openTags - selfClosingTags - closeTags
        
        if (i >= startLine - 1) {
          endLine = i + 1
          if (depth === 0 && i > startLine - 1) {
            break
          }
        }
      }
      
      const blockLineCount = endLine - startLine + 1
      
      if (blockLineCount >= 10) {
        // Convert className to PascalCase component name suggestion
        const componentName = className.charAt(0).toUpperCase() + className.slice(1)
        
        warnings.push(
          `⚠️  ${filePath}:${startLine}-${endLine}: Semantic section '${className}' detected (${blockLineCount} lines). Consider extracting to ${componentName} component.`
        )
      }
    }
  }
}

function checkExtractableComponents() {
  const pagesDir = 'src/pages'
  
  if (!fs.existsSync(pagesDir)) {
    return
  }
  
  function walkDir(dir) {
    const files = fs.readdirSync(dir)
    
    for (const file of files) {
      const filePath = path.join(dir, file)
      const stat = fs.statSync(filePath)
      
      if (stat.isDirectory()) {
        walkDir(filePath)
      } else if (file.endsWith('.page.tsx') || file.endsWith('.page.jsx')) {
        const content = fs.readFileSync(filePath, 'utf-8')
        analyzePageFile(filePath, content)
      }
    }
  }
  
  walkDir(pagesDir)
  
  if (warnings.length > 0) {
    console.log('\n⚠️  Component Extraction Suggestions:\n')
    warnings.forEach(warning => console.log(`  ${warning}`))
    console.log('\n📖 See .cursor/RULES.md → Component Extraction Rule\n')
    return false
  }
  
  return true
}

// Run check
const passed = checkExtractableComponents()
process.exit(passed ? 0 : 0) // Exit 0 (warnings only, not errors)

