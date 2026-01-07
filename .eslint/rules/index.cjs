/**
 * Custom ESLint Rules for Merlin Dev Frontend
 * 
 * These rules enforce project-specific standards defined in .cursor/RULES.md
 */

module.exports = {
  // Styling & File Standards
  'no-inline-styles': require('./no-inline-styles.cjs'),
  'no-hardcoded-colors': require('./no-hardcoded-colors.cjs'),
  'no-css-files': require('./no-css-files.cjs'),
  'require-colocated-styles': require('./require-colocated-styles.cjs'),
  'styles-import-last': require('./styles-import-last.cjs'),
  
  // Component Standards
  'component-max-lines': require('./component-max-lines.cjs'),
  'props-naming-convention': require('./props-naming-convention.cjs'),
  'no-forward-ref': require('./no-forward-ref.cjs'),
  
  // File & Folder Standards
  'file-naming-convention': require('./file-naming-convention.cjs'),
  'enforce-src-structure': require('./enforce-src-structure.cjs'),
  
  // Routing Standards
  'require-paths-constant': require('./require-paths-constant.cjs'),
}

