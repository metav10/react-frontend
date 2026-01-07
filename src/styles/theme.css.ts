import { createThemeContract, createGlobalTheme } from '@vanilla-extract/css'

import { colors } from './colors'

export const vars = createThemeContract({
  color: {
    primary: {
      50: '',
      100: '',
      200: '',
      300: '',
      400: '',
      500: '',
      600: '',
      700: '',
      800: '',
      900: '',
      950: '',
    },
    gray: {
      50: '',
      100: '',
      200: '',
      300: '',
      400: '',
      500: '',
      600: '',
      700: '',
      800: '',
      900: '',
      950: '',
    },
    success: {
      light: '',
      main: '',
      dark: '',
    },
    error: {
      light: '',
      main: '',
      dark: '',
    },
    warning: {
      light: '',
      main: '',
      dark: '',
    },
    info: {
      light: '',
      main: '',
      dark: '',
    },
    background: {
      default: '',
      paper: '',
      elevated: '',
    },
    text: {
      primary: '',
      secondary: '',
      disabled: '',
      inverse: '',
    },
    border: {
      default: '',
      light: '',
      strong: '',
    },
    overlay: {
      dark: '',
      darker: '',
      light: '',
      lighter: '',
    },
  },
  // Spacing removed - use hardcoded pixel values directly in styles
  fontSize: {
    h1: '',
    h2: '',
    h3: '',
    h4: '',
    h5: '',
    h6: '',
    body: '',
    bodySmall: '',
    caption: '',
    button: '',
  },
  fontWeight: {
    normal: '',
    medium: '',
    semibold: '',
    bold: '',
  },
  lineHeight: {
    tight: '',
    normal: '',
    relaxed: '',
  },
  borderRadius: {
    none: '',
    sm: '',
    base: '',
    md: '',
    lg: '',
    xl: '',
    '2xl': '',
    full: '',
  },
  shadow: {
    sm: '',
    base: '',
    md: '',
    lg: '',
    xl: '',
    '2xl': '',
  },
  transition: {
    fast: '',
    base: '',
    slow: '',
  },
  zIndex: {
    base: '',
    dropdown: '',
    sticky: '',
    fixed: '',
    modal: '',
    modalContent: '',
    popover: '',
    tooltip: '',
    notification: '',
  },
})

createGlobalTheme(':root', vars, {
  color: colors,
  // Spacing removed - use hardcoded pixel values directly in styles
  fontSize: {
    h1: '48px',
    h2: '40px',
    h3: '32px',
    h4: '24px',
    h5: '20px',
    h6: '18px',
    body: '16px',
    bodySmall: '14px',
    caption: '12px',
    button: '16px',
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
  borderRadius: {
    none: '0',
    sm: '2px',
    base: '4px',
    md: '6px',
    lg: '8px',
    xl: '12px',
    '2xl': '16px',
    full: '9999px',
  },
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  },
  transition: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  // Z-index layers (semantic naming for stacking context)
  zIndex: {
    base: '0', // Base layer
    dropdown: '1000', // Dropdowns, popovers
    sticky: '1020', // Sticky elements
    fixed: '1030', // Fixed positioned elements
    modal: '1040', // Modal backdrops
    modalContent: '1050', // Modal content
    popover: '1060', // Popovers (above modals)
    tooltip: '1070', // Tooltips (above everything)
    notification: '1080', // Notifications, toasts
  },
})
