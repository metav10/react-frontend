/**
 * Centralized External Components
 *
 * This file serves as a single import point for all external UI components and libraries.
 * This makes it easy to replace or upgrade libraries without touching every file in the codebase.
 *
 * Usage:
 * ```typescript
 * // Instead of:
 * import { Link } from 'react-router-dom'
 * import * as Dialog from '@base-ui-components/react/Dialog'
 *
 * // Do this:
 * import { Link, DialogRoot, DialogBackdrop } from '@/lib/external-components'
 * ```
 *
 * Benefits:
 * - Single source of truth for external dependencies
 * - Easy to swap libraries (e.g., Radix UI → Base UI → Material UI)
 * - Consistent API across the application
 * - Better tree-shaking and bundle optimization
 */

// ============================================================================
// React Router - Routing Components
// ============================================================================

export {
  BrowserRouter,
  Link,
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
  createSearchParams,
  generatePath,
  matchPath,
  matchRoutes,
  renderMatches,
  resolvePath,
  useBlocker,
  useHref,
  useInRouterContext,
  useLinkClickHandler,
  useLocation,
  useMatch,
  useNavigate,
  useNavigationType,
  useOutlet,
  useOutletContext,
  useParams,
  useResolvedPath,
  useRoutes,
  useSearchParams,
} from 'react-router-dom'

export type {
  BrowserRouterProps,
  LinkProps,
  NavLinkProps,
  NavigateProps,
  OutletProps,
  RouteProps,
  RoutesProps,
} from 'react-router-dom'

// ============================================================================
// Base UI - Dialog Component (Headless UI Primitives)
// ============================================================================

// Note: Base UI exports Dialog as a namespace with subcomponents
// We import the namespace and re-export individual components for consistency
// Documentation: https://base-ui.com/react/components/dialog

import { Dialog } from '@base-ui/react/dialog'

// Re-export Dialog subcomponents with our naming convention
export const DialogRoot = Dialog.Root
export const DialogBackdrop = Dialog.Backdrop
export const DialogClose = Dialog.Close
export const DialogDescription = Dialog.Description
export const DialogPopup = Dialog.Popup
export const DialogTitle = Dialog.Title
export const DialogTrigger = Dialog.Trigger
export const DialogPortal = Dialog.Portal
export const DialogViewport = Dialog.Viewport

// Re-export type-only imports
export type {
  DialogBackdropProps,
  DialogCloseProps,
  DialogDescriptionProps,
  DialogPopupProps,
  DialogPortalProps,
  DialogRootProps,
  DialogTitleProps,
  DialogTriggerProps,
  DialogViewportProps,
} from '@base-ui/react/dialog'

// ============================================================================
// Lucide React - Modern Icon Library
// ============================================================================

export {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  Edit,
  Menu,
  Plus,
  Search,
  Settings,
  Trash2,
  X,
} from 'lucide-react'

// Alias exports for backward compatibility with Radix icon names
export { X as Cross2Icon } from 'lucide-react'
export { ChevronDown as ChevronDownIcon } from 'lucide-react'
export { ChevronLeft as ChevronLeftIcon } from 'lucide-react'
export { ChevronRight as ChevronRightIcon } from 'lucide-react'
export { ChevronUp as ChevronUpIcon } from 'lucide-react'
export { Circle as DotFilledIcon } from 'lucide-react'
export { Menu as HamburgerMenuIcon } from 'lucide-react'
export { Search as MagnifyingGlassIcon } from 'lucide-react'
export { Settings as MixerHorizontalIcon } from 'lucide-react'
export { Edit as Pencil1Icon } from 'lucide-react'
export { Plus as PlusIcon } from 'lucide-react'
export { Trash2 as TrashIcon } from 'lucide-react'

// ============================================================================
// Future: Add more external components here
// ============================================================================

// Examples of what could be added:
// - Tooltip, Popover, Dropdown (Base UI)
// - Form libraries (React Hook Form, Formik)
// - Date pickers, Select components
// - Animation libraries (Framer Motion)
// - More Lucide icons as needed (import individually for better tree-shaking)
// - etc.

// Note: Lucide React exports individual icon components.
// Import only the icons you need for optimal bundle size.
// See https://lucide.dev for the full icon list.
