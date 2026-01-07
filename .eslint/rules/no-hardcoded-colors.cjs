/**
 * @fileoverview Disallow hardcoded color values in CSS files
 * @author Merlin Dev Team
 * 
 * Rule: no-hardcoded-colors
 * Enforces using theme color tokens from vars.color.*
 */

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow hardcoded color values in .css.ts files',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      noHardcodedColor: 'Hardcoded color "{{value}}" detected. Use vars.color.* from theme instead.',
    },
    schema: [],
  },

  create(context) {
    const filename = context.getFilename()
    
    // Only check .css.ts files (not theme.css.ts or colors.ts)
    if (!filename.endsWith('.css.ts') || 
        filename.includes('theme.css.ts') || 
        filename.includes('colors.ts')) {
      return {}
    }

    return {
      Literal(node) {
        if (typeof node.value !== 'string') return
        
        const value = node.value
        
        // Check for hex colors
        if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) {
          context.report({
            node,
            messageId: 'noHardcodedColor',
            data: { value },
          })
        }
        
        // Check for rgb/rgba
        if (/^rgba?\s*\(/i.test(value)) {
          context.report({
            node,
            messageId: 'noHardcodedColor',
            data: { value },
          })
        }
        
        // Check for hsl/hsla
        if (/^hsla?\s*\(/i.test(value)) {
          context.report({
            node,
            messageId: 'noHardcodedColor',
            data: { value },
          })
        }
      },
      
      TemplateElement(node) {
        const value = node.value.raw
        
        // Check for hex colors in template literals
        if (/#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})\b/i.test(value)) {
          context.report({
            node,
            messageId: 'noHardcodedColor',
            data: { value: value.match(/#[0-9a-f]{3,8}/i)?.[0] || 'color' },
          })
        }
      },
    }
  },
}

