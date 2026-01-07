/**
 * @fileoverview Require using PATHS constant for route definitions
 * @author Merlin Dev Team
 * 
 * Rule: require-paths-constant
 * Enforces using PATHS constant instead of hardcoded route strings
 */

module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Require using PATHS constant for route definitions',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      usePATHS: 'Use PATHS.{{suggestedKey}} instead of hardcoded path "{{path}}". Import from @/constants/paths',
    },
    schema: [],
  },

  create(context) {
    let hasPATHSImport = false
    
    return {
      ImportDeclaration(node) {
        if (node.source.value === '@/constants/paths') {
          hasPATHSImport = true
        }
      },
      
      JSXAttribute(node) {
        // Check for 'to' prop in Link components
        if (node.name && node.name.name === 'to' && node.value) {
          if (node.value.type === 'Literal' && typeof node.value.value === 'string') {
            const path = node.value.value
            
            // Skip root path and relative paths
            if (path === '/' || !path.startsWith('/')) return
            
            // Suggest PATHS constant
            const pathName = path.slice(1).toUpperCase().replace(/[/-]/g, '_')
            
            context.report({
              node: node.value,
              messageId: 'usePATHS',
              data: { 
                path,
                suggestedKey: pathName
              },
            })
          }
        }
        
        // Check for 'path' prop in Route components
        if (node.name && node.name.name === 'path' && node.value) {
          if (node.value.type === 'Literal' && typeof node.value.value === 'string') {
            const path = node.value.value
            
            // Skip root path and wildcards
            if (path === '/' || path === '*' || path.startsWith(':')) return
            
            const pathName = path.slice(1).toUpperCase().replace(/[/-]/g, '_')
            
            context.report({
              node: node.value,
              messageId: 'usePATHS',
              data: { 
                path,
                suggestedKey: pathName
              },
            })
          }
        }
      },
      
      CallExpression(node) {
        // Check for navigate('/path') calls
        if (node.callee.name === 'navigate' && node.arguments.length > 0) {
          const arg = node.arguments[0]
          if (arg.type === 'Literal' && typeof arg.value === 'string') {
            const path = arg.value
            
            if (path === '/' || !path.startsWith('/')) return
            
            const pathName = path.slice(1).toUpperCase().replace(/[/-]/g, '_')
            
            context.report({
              node: arg,
              messageId: 'usePATHS',
              data: { 
                path,
                suggestedKey: pathName
              },
            })
          }
        }
      },
    }
  },
}

