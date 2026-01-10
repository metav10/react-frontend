import path from 'path'

import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import checker from 'vite-plugin-checker'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    vanillaExtractPlugin(),
    // Show TypeScript errors in terminal during dev
    // Forces FULL type checking (catches unused exports too)
    checker({
      typescript: {
        tsconfigPath: './tsconfig.app.json',
        buildMode: true, // Force full build mode instead of incremental
      },
      overlay: {
        initialIsOpen: false, // Don't block the UI with overlay by default
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
