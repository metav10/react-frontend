/**
 * @fileoverview Enforce maximum lines per component file
 * @author Merlin Dev Team
 * 
 * Rule: component-max-lines
 * Warns when component files exceed recommended line count
 */

module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Enforce maximum lines per component file',
      category: 'Best Practices',
      recommended: false,
    },
    messages: {
      tooManyLines: 'Component file has {{count}} lines (max recommended: {{max}}). Consider splitting into smaller components.',
    },
    schema: [
      {
        type: 'object',
        properties: {
          max: {
            type: 'number',
            default: 250,
          },
          skipComments: {
            type: 'boolean',
            default: true,
          },
        },
        additionalProperties: false,
      },
    ],
  },

  create(context) {
    const filename = context.getFilename()
    const options = context.options[0] || {}
    const maxLines = options.max || 250
    
    // Only check component files (.tsx, .jsx)
    if (!filename.match(/\.(tsx|jsx)$/)) {
      return {}
    }
    
    // Skip test files
    if (filename.match(/\.(test|spec)\.(tsx|jsx)$/)) {
      return {}
    }

    return {
      Program(node) {
        const sourceCode = context.getSourceCode()
        const lines = sourceCode.lines
        const lineCount = lines.length
        
        if (lineCount > maxLines) {
          context.report({
            node,
            messageId: 'tooManyLines',
            data: {
              count: lineCount,
              max: maxLines,
            },
          })
        }
      },
    }
  },
}

