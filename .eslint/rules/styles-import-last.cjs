/**
 * @fileoverview Enforce style imports must be last
 * @author Merlin Dev Team
 * 
 * Rule: styles-import-last
 * Enforces that style imports (.css.ts) appear after all other imports
 */

module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Style imports (.css.ts) must be last',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      styleNotLast: 'Style imports (.css.ts) must be last in import order',
    },
    schema: [],
    fixable: 'code',
  },

  create(context) {
    return {
      Program(node) {
        const imports = node.body.filter(n => n.type === 'ImportDeclaration')
        if (imports.length === 0) return

        const styleImportIndex = imports.findIndex(imp =>
          imp.source.value.includes('.css.ts') || imp.source.value.includes('.css')
        )

        if (styleImportIndex === -1) return // No style imports

        const hasNonStyleAfter = imports
          .slice(styleImportIndex + 1)
          .some(
            imp => !imp.source.value.includes('.css.ts') && !imp.source.value.includes('.css')
          )

        if (hasNonStyleAfter) {
          context.report({
            node: imports[styleImportIndex],
            messageId: 'styleNotLast',
          })
        }
      },
    }
  },
}

