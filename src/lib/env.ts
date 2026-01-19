/**
 * Environment Variables
 * Type-safe access to environment variables
 */

export const env = {
  // Built-in Vite variables
  DEV: import.meta.env.DEV,
  PROD: import.meta.env.PROD,
  MODE: import.meta.env.MODE,
} as const
