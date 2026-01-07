/**
 * Centralized color palette
 * Type-safe color definitions for the entire application
 *
 * Usage:
 * ```typescript
 * import { colors } from '@/styles/colors'
 * backgroundColor: colors.primary[500]
 * ```
 */

export const colors = {
  // Primary brand color
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
    950: '#082f49',
  },

  // Grayscale
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
    950: '#030712',
  },

  // Success (green)
  success: {
    light: '#86efac',
    main: '#22c55e',
    dark: '#16a34a',
  },

  // Warning (yellow/orange)
  warning: {
    light: '#fcd34d',
    main: '#f59e0b',
    dark: '#d97706',
  },

  // Error (red)
  error: {
    light: '#fca5a5',
    main: '#ef4444',
    dark: '#dc2626',
  },

  // Info (blue)
  info: {
    light: '#7dd3fc',
    main: '#0ea5e9',
    dark: '#0284c7',
  },

  // Semantic colors
  background: {
    default: '#ffffff',
    paper: '#f9fafb',
    elevated: '#ffffff',
  },

  text: {
    primary: '#111827',
    secondary: '#6b7280',
    disabled: '#9ca3af',
    inverse: '#ffffff', // White text for dark backgrounds
  },

  border: {
    default: '#e5e7eb',
    light: '#f3f4f6',
    strong: '#d1d5db',
  },

  overlay: {
    dark: 'rgba(0, 0, 0, 0.5)',
    darker: 'rgba(0, 0, 0, 0.7)',
    light: 'rgba(255, 255, 255, 0.5)',
    lighter: 'rgba(255, 255, 255, 0.8)',
  },
} as const

// Type exports for type-safe usage
export type ColorPalette = typeof colors
export type ColorShade = keyof typeof colors.primary
export type ColorCategory = keyof typeof colors
