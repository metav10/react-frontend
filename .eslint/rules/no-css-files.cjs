/**
 * @fileoverview Disallow .css, .scss, .sass, .less files
 * @author Merlin Dev Team
 * 
 * Rule: no-css-files
 * Enforces using only .css.ts files for styling
 */

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow .css, .scss, .sass, .less files',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      noCssFile: 'File extension "{{ext}}" is not allowed. Use .css.ts with vanilla-extract instead.',
    },
    schema: [],
  },

  create(context) {
    const filename = context.getFilename()
    const forbiddenExtensions = ['.css', '.scss', '.sass', '.less']
    
    for (const ext of forbiddenExtensions) {
      if (filename.endsWith(ext) && !filename.endsWith('.css.ts')) {
        return {
          Program(node) {
            context.report({
              node,
              messageId: 'noCssFile',
              data: { ext },
            })
          },
        }
      }
    }
    
    return {}
  },
}

