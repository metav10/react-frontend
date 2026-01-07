import { style } from '@vanilla-extract/css'

import { vars } from '@/styles/theme.css'

export const nav = style({
  display: 'flex',
  gap: '16px',
  padding: '16px',
  backgroundColor: vars.color.background.paper,
  boxShadow: vars.shadow.sm,
  justifyContent: 'center',
})
