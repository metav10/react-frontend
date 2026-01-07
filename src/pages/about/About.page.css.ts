import { style } from '@vanilla-extract/css'

import { vars } from '@/styles/theme.css'

export const pageContainer = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  paddingTop: '64px',
  paddingBottom: '64px',
  gap: '32px',
})

export const title = style({
  fontSize: vars.fontSize.h1,
  fontWeight: vars.fontWeight.bold,
  color: vars.color.text.primary,
})

export const description = style({
  fontSize: vars.fontSize.h5,
  color: vars.color.text.secondary,
  textAlign: 'center',
})

export const buttonContainer = style({
  marginTop: '32px',
})
