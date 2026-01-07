/**
 * @fileoverview Enforce props naming convention: ComponentNameProps
 * @author Merlin Dev Team
 * 
 * Rule: props-naming-convention
 * Enforces that props types are named after the component (e.g., ButtonProps, DialogProps)
 */

module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Enforce props naming convention: ComponentNameProps',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      invalidPropsName: 'Props type should be named "{{componentName}}Props", but found "{{propsName}}"',
    },
    schema: [],
  },

  create(context) {
    return {
      ExportNamedDeclaration(node) {
        // Check for type/interface exports
        if (node.declaration) {
          const { declaration } = node
          if (
            (declaration.type === 'TSTypeAliasDeclaration' ||
              declaration.type === 'TSInterfaceDeclaration') &&
            declaration.id.name.endsWith('Props')
          ) {
            const filename = context.getFilename()
            const componentName = filename.split('/').pop().replace(/\.(tsx|ts)$/, '')

            const expectedPropsName = `${componentName}Props`
            const actualPropsName = declaration.id.name

            if (actualPropsName !== expectedPropsName) {
              context.report({
                node: declaration.id,
                messageId: 'invalidPropsName',
                data: {
                  componentName,
                  propsName: actualPropsName,
                },
              })
            }
          }
        }
      },
    }
  },
}

