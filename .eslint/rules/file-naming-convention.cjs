/**
 * @fileoverview Enforce file naming conventions
 * @author Merlin Dev Team
 * 
 * Rule: file-naming-convention
 * Enforces PascalCase for components, camelCase for utilities, etc.
 */

const path = require('path')

module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Enforce file naming conventions',
      category: 'Best Practices',
      recommended: true,
    },
    messages: {
      componentPascalCase: 'Component file "{{filename}}" should be PascalCase (e.g., {{suggestion}}.tsx)',
      hookCamelCase: 'Hook file "{{filename}}" should be camelCase starting with "use" (e.g., {{suggestion}}.ts)',
      utilCamelCase: 'Utility file "{{filename}}" should be camelCase (e.g., {{suggestion}}.ts)',
      pageFile: 'Page file should use .page.tsx extension (e.g., {{suggestion}}.page.tsx)',
    },
    schema: [],
  },

  create(context) {
    const filename = context.getFilename()
    const basename = path.basename(filename, path.extname(filename))
    
    // Skip index files and config files
    if (basename === 'index' || filename.includes('config') || filename.includes('.config')) {
      return {}
    }
    
    // Skip files in node_modules
    if (filename.includes('node_modules')) {
      return {}
    }

    return {
      Program(node) {
        // Check component files (.tsx, .jsx)
        if (filename.match(/\.(tsx|jsx)$/)) {
          // Check if it's in components/ or pages/
          const isComponent = filename.includes('/components/') || filename.includes('/pages/')
          
          if (isComponent && !filename.includes('.page.')) {
            // Should be PascalCase
            if (!/^[A-Z][a-zA-Z0-9]*$/.test(basename)) {
              const suggestion = basename.charAt(0).toUpperCase() + basename.slice(1)
              
              context.report({
                node,
                messageId: 'componentPascalCase',
                data: {
                  filename: basename,
                  suggestion,
                },
              })
            }
          }
          
          // Check page files
          if (filename.includes('/pages/') && !filename.includes('.page.')) {
            const suggestion = basename.charAt(0).toUpperCase() + basename.slice(1)
            
            context.report({
              node,
              messageId: 'pageFile',
              data: {
                filename: basename,
                suggestion,
              },
            })
          }
        }
        
        // Check hook files
        if (filename.includes('/hooks/') && filename.match(/\.(ts|tsx)$/)) {
          if (!basename.startsWith('use') || !/^use[A-Z]/.test(basename)) {
            const suggestion = 'use' + basename.charAt(0).toUpperCase() + basename.slice(1)
            
            context.report({
              node,
              messageId: 'hookCamelCase',
              data: {
                filename: basename,
                suggestion,
              },
            })
          }
        }
        
        // Check utility files
        if ((filename.includes('/utils/') || filename.includes('/lib/')) && filename.match(/\.(ts|tsx)$/)) {
          if (/^[A-Z]/.test(basename)) {
            const suggestion = basename.charAt(0).toLowerCase() + basename.slice(1)
            
            context.report({
              node,
              messageId: 'utilCamelCase',
              data: {
                filename: basename,
                suggestion,
              },
            })
          }
        }
      },
    }
  },
}

