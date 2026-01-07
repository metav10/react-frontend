import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

import { vars } from '@/styles/theme.css'

export const buttonBase = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: vars.borderRadius.md,
  fontWeight: vars.fontWeight.medium,
  transition: `all ${vars.transition.base}`,
  cursor: 'pointer',
  border: 'none',
  outline: 'none',
  textDecoration: 'none',
  userSelect: 'none',
  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
  ':focus-visible': {
    outline: `2px solid ${vars.color.primary[500]}`,
    outlineOffset: '2px',
  },
})

export const button = recipe({
  base: buttonBase,
  variants: {
    variant: {
      primary: {
        backgroundColor: vars.color.primary[500],
        color: vars.color.text.inverse,
        ':hover:not(:disabled)': {
          backgroundColor: vars.color.primary[600],
        },
        ':active:not(:disabled)': {
          backgroundColor: vars.color.primary[700],
        },
      },
      secondary: {
        backgroundColor: vars.color.gray[100],
        color: vars.color.text.primary,
        ':hover:not(:disabled)': {
          backgroundColor: vars.color.gray[200],
        },
        ':active:not(:disabled)': {
          backgroundColor: vars.color.gray[300],
        },
      },
      outline: {
        backgroundColor: 'transparent',
        color: vars.color.primary[600],
        border: `1px solid ${vars.color.border.default}`,
        ':hover:not(:disabled)': {
          backgroundColor: vars.color.gray[50],
          borderColor: vars.color.primary[500],
        },
        ':active:not(:disabled)': {
          backgroundColor: vars.color.gray[100],
        },
      },
      ghost: {
        backgroundColor: 'transparent',
        color: vars.color.text.primary,
        ':hover:not(:disabled)': {
          backgroundColor: vars.color.gray[100],
        },
        ':active:not(:disabled)': {
          backgroundColor: vars.color.gray[200],
        },
      },
      danger: {
        backgroundColor: vars.color.error.main,
        color: vars.color.text.inverse,
        ':hover:not(:disabled)': {
          backgroundColor: vars.color.error.dark,
        },
        ':active:not(:disabled)': {
          opacity: 0.9,
        },
      },
    },
    size: {
      sm: {
        height: '32px',
        paddingLeft: '12px',
        paddingRight: '12px',
        fontSize: vars.fontSize.bodySmall,
        gap: '4px',
      },
      md: {
        height: '40px',
        paddingLeft: '16px',
        paddingRight: '16px',
        fontSize: vars.fontSize.button,
        gap: '8px',
      },
      lg: {
        height: '48px',
        paddingLeft: '24px',
        paddingRight: '24px',
        fontSize: vars.fontSize.h5,
        gap: '8px',
      },
    },
    fullWidth: {
      true: {
        width: '100%',
      },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})
