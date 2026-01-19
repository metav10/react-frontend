/**
 * @fileoverview Require colocated style files for components
 * @author Merlin Dev Team
 * 
 * Rule: require-colocated-styles
 * Warns when importing styles from outside the component's directory
 */

const path = require('path')

module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Require colocated style files for components',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      notColocated: 'Style import "{{importPath}}" should be colocated in the same directory. Move styles to {{componentDir}}/',
      avoidRecipesDir: 'Component styles should not be in src/styles/recipes/. Move to component directory instead.',
    },
    schema: [],
  },

  create(context) {
    const filename = context.getFilename()
    
    // Only check component files
    // Exclude: main.tsx (app entry point imports global styles)
    if (!filename.match(/\.(tsx|jsx)$/) || filename.endsWith('main.tsx')) {
      return {}
    }

    return {
      ImportDeclaration(node) {
        const importPath = node.source.value
        
        // Check if importing a .css.ts file
        if (!importPath.endsWith('.css.ts') && !importPath.endsWith('.css')) {
          return
        }
        
        // Flag imports from recipes directory
        if (importPath.includes('/styles/recipes/')) {
          context.report({
            node: node.source,
            messageId: 'avoidRecipesDir',
          })
          return
        }
        
        // Check if import is from same directory
        if (!importPath.startsWith('./') && !importPath.startsWith('../')) {
          return // Absolute imports or from node_modules
        }
        
        const componentDir = path.dirname(filename)
        const resolvedImportPath = path.resolve(path.dirname(filename), importPath)
        const importDir = path.dirname(resolvedImportPath)
        
        if (componentDir !== importDir) {
          const componentName = path.basename(componentDir)
          
          context.report({
            node: node.source,
            messageId: 'notColocated',
            data: {
              importPath,
              componentDir: componentName,
            },
          })
        }
      },
    }
  },
}

