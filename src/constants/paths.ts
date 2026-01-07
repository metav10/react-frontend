/**
 * Centralized route paths for React Router
 *
 * Usage:
 * - Import: `import { PATHS } from '@/constants/paths'`
 * - In Routes: `<Route path={PATHS.HOME} element={<Home />} />`
 * - In Links: `<Link to={PATHS.ABOUT}>About</Link>`
 *
 * Benefits:
 * - Single source of truth for all routes
 * - Type-safe route references
 * - Easy refactoring (change path in one place)
 * - Avoid typos and broken links
 * - Auto-complete support in IDE
 */

export const PATHS = {
  // Main pages
  HOME: '/',
  ABOUT: '/about',

  // Add more paths as needed:
  // AUTH
  // LOGIN: '/login',
  // REGISTER: '/register',

  // USER
  // PROFILE: '/profile',
  // SETTINGS: '/settings',

  // ADMIN
  // DASHBOARD: '/admin/dashboard',
} as const

// Type for route paths (useful for type-safe navigation)
export type RoutePath = (typeof PATHS)[keyof typeof PATHS]
