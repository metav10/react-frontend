import { defineProperties, createSprinkles } from '@vanilla-extract/sprinkles'

import { vars } from './theme.css'

const colors = vars.color

const responsiveProperties = defineProperties({
  conditions: {
    mobile: {},
    tablet: { '@media': 'screen and (min-width: 768px)' },
    desktop: { '@media': 'screen and (min-width: 1024px)' },
  },
  defaultCondition: 'mobile',
  properties: {
    display: ['none', 'flex', 'block', 'inline', 'inline-block', 'grid', 'inline-flex'],
    flexDirection: ['row', 'column', 'row-reverse', 'column-reverse'],
    justifyContent: [
      'stretch',
      'flex-start',
      'center',
      'flex-end',
      'space-around',
      'space-between',
      'space-evenly',
    ],
    alignItems: ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'],
    alignSelf: ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'],
    flexWrap: ['nowrap', 'wrap', 'wrap-reverse'],
    flexGrow: [0, 1],
    flexShrink: [0, 1],
    gap: ['0', '4px', '8px', '12px', '16px', '24px', '32px', '48px'],
    width: {
      full: '100%',
      auto: 'auto',
      fit: 'fit-content',
      min: 'min-content',
      max: 'max-content',
    },
    height: {
      full: '100%',
      auto: 'auto',
      fit: 'fit-content',
      min: 'min-content',
      max: 'max-content',
    },
    gridTemplateColumns: {
      1: 'repeat(1, minmax(0, 1fr))',
      2: 'repeat(2, minmax(0, 1fr))',
      3: 'repeat(3, minmax(0, 1fr))',
      4: 'repeat(4, minmax(0, 1fr))',
      6: 'repeat(6, minmax(0, 1fr))',
      12: 'repeat(12, minmax(0, 1fr))',
    },
  },
})

const unresponsiveProperties = defineProperties({
  properties: {
    position: ['relative', 'absolute', 'fixed', 'sticky'],
    fontSize: vars.fontSize,
    fontWeight: vars.fontWeight,
    lineHeight: vars.lineHeight,
    textAlign: ['left', 'center', 'right'],
    borderRadius: vars.borderRadius,
    cursor: ['default', 'pointer', 'not-allowed'],
    pointerEvents: ['none', 'auto'],
    opacity: {
      0: '0',
      50: '0.5',
      100: '1',
    },
    overflow: ['hidden', 'auto', 'visible', 'scroll'],
    overflowX: ['hidden', 'auto', 'visible', 'scroll'],
    overflowY: ['hidden', 'auto', 'visible', 'scroll'],
    transition: {
      all: `all ${vars.transition.base}`,
      colors: `color ${vars.transition.base}, background-color ${vars.transition.base}, border-color ${vars.transition.base}`,
      opacity: `opacity ${vars.transition.base}`,
      transform: `transform ${vars.transition.base}`,
    },
  },
})

const colorProperties = defineProperties({
  properties: {
    color: {
      primary: colors.primary[600],
      secondary: colors.gray[600],
      success: colors.success.main,
      error: colors.error.main,
      warning: colors.warning.main,
      info: colors.info.main,
      textPrimary: colors.text.primary,
      textSecondary: colors.text.secondary,
      textDisabled: colors.text.disabled,
    },
    backgroundColor: {
      primary: colors.primary[500],
      primaryHover: colors.primary[600],
      secondary: colors.gray[100],
      secondaryHover: colors.gray[200],
      success: colors.success.main,
      error: colors.error.main,
      warning: colors.warning.main,
      info: colors.info.main,
      background: colors.background.default,
      paper: colors.background.paper,
      elevated: colors.background.elevated,
      transparent: 'transparent',
    },
    borderColor: {
      default: colors.border.default,
      light: colors.border.light,
      strong: colors.border.strong,
      primary: colors.primary[500],
      error: colors.error.main,
      transparent: 'transparent',
    },
  },
})

export const sprinkles = createSprinkles(
  responsiveProperties,
  unresponsiveProperties,
  colorProperties
)

export type Sprinkles = Parameters<typeof sprinkles>[0]
