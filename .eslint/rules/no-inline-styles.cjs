/**
 * @fileoverview Disallow inline style attributes in JSX
 * @author Merlin Dev Team
 * 
 * Rule: no-inline-styles
 * Enforces using CSS classes or sprinkles instead of inline styles
 */

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow inline style attributes in JSX',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      noInlineStyle: 'Inline styles are not allowed. Use vanilla-extract classes or sprinkles instead.',
    },
    schema: [],
  },

  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name && node.name.name === 'style') {
          context.report({
            node,
            messageId: 'noInlineStyle',
          })
        }
      },
    }
  },
}

