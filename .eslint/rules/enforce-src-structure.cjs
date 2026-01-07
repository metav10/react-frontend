/**
 * @fileoverview Enforce src/ folder structure
 * @author Merlin Dev Team
 * 
 * Rule: enforce-src-structure
 * Enforces that only main.tsx, App.tsx, and App.css.ts are in src/ root
 */

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Enforce src/ folder structure',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      invalidRootFile: 'Only main.tsx, App.tsx, and App.css.ts are allowed in src/ root. Move this file to appropriate subdirectory (components/, pages/, hooks/, etc.).',
    },
    schema: [],
  },

  create(context) {
    return {
      Program(node) {
        const filename = context.getFilename()
        const relativePath = filename.replace(/.*\/src\//, 'src/')

        // Check if file is directly in src/ (not in subdirectory)
        const isInSrcRoot = relativePath.match(/^src\/[^/]+$/)

        if (isInSrcRoot) {
          const allowedFiles = ['src/main.tsx', 'src/App.tsx', 'src/App.css.ts']
          if (!allowedFiles.includes(relativePath)) {
            context.report({
              node,
              messageId: 'invalidRootFile',
            })
          }
        }
      },
    }
  },
}

