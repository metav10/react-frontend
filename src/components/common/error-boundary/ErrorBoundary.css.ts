import { style } from '@vanilla-extract/css'

import { vars } from '@/styles/theme.css'

export const errorContainer = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  padding: '32px',
  backgroundColor: vars.color.background.default,
  color: vars.color.text.primary,
})

export const errorCard = style({
  maxWidth: '600px',
  width: '100%',
  padding: '32px',
  backgroundColor: vars.color.background.elevated,
  borderRadius: vars.borderRadius.xl,
  boxShadow: vars.shadow.lg,
  border: `1px solid ${vars.color.border.default}`,
})

export const errorIcon = style({
  width: '64px',
  height: '64px',
  marginBottom: '24px',
  color: vars.color.error.main,
})

export const errorTitle = style({
  fontSize: vars.fontSize.h3,
  fontWeight: vars.fontWeight.bold,
  marginBottom: '16px',
  color: vars.color.text.primary,
})

export const errorMessage = style({
  fontSize: vars.fontSize.body,
  color: vars.color.text.secondary,
  marginBottom: '24px',
  lineHeight: vars.lineHeight.relaxed,
})

export const errorDetails = style({
  marginTop: '24px',
  padding: '16px',
  backgroundColor: vars.color.background.default,
  borderRadius: vars.borderRadius.md,
  border: `1px solid ${vars.color.border.default}`,
  maxHeight: '200px',
  overflow: 'auto',
})

export const errorDetailsTitle = style({
  fontSize: vars.fontSize.bodySmall,
  fontWeight: vars.fontWeight.semibold,
  marginBottom: '8px',
  color: vars.color.text.secondary,
})

export const errorDetailsContent = style({
  fontSize: vars.fontSize.caption,
  fontFamily: 'monospace',
  color: vars.color.error.main,
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
})

export const buttonGroup = style({
  display: 'flex',
  gap: '12px',
  marginTop: '24px',
})
