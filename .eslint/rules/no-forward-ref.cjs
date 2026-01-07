/**
 * @fileoverview Disallow forwardRef in React 19
 * @author Merlin Dev Team
 * 
 * Rule: no-forward-ref
 * Enforces using ref as a regular prop instead of forwardRef (React 19 best practice)
 */

module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow forwardRef in React 19 (use ref as prop)',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      noForwardRef: 'React 19: Use ref as a regular prop instead of forwardRef. Add ref?: React.Ref<T> to your props.',
    },
    schema: [],
  },

  create(context) {
    return {
      ImportSpecifier(node) {
        if (node.imported.name === 'forwardRef' && node.parent.source.value === 'react') {
          context.report({
            node,
            messageId: 'noForwardRef',
          })
        }
      },
      
      CallExpression(node) {
        if (
          node.callee.type === 'Identifier' &&
          node.callee.name === 'forwardRef' &&
          node.arguments.length > 0
        ) {
          context.report({
            node,
            messageId: 'noForwardRef',
          })
        }
      },
    }
  },
}

