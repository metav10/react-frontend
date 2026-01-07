import { style } from '@vanilla-extract/css'

import { vars } from '@/styles/theme.css'

export const featureList = style({
  marginTop: '48px',
  padding: '24px',
  backgroundColor: vars.color.background.paper,
  borderRadius: vars.borderRadius.lg,
})

export const featureText = style({
  fontSize: vars.fontSize.bodySmall,
  color: vars.color.text.secondary,
})
