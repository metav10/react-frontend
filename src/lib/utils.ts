import { clsx, type ClassValue } from 'clsx'

/**
 * Utility function to merge class names
 * Combines clsx for conditional classes with vanilla-extract class merging
 *
 * @param inputs - Class values to merge
 * @returns Merged class name string
 *
 * @example
 * ```ts
 * cn('base-class', condition && 'conditional-class', styles.custom)
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs)
}
