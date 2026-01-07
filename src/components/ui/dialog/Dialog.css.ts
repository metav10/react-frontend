import { keyframes, style } from '@vanilla-extract/css'

import { vars } from '@/styles/theme.css'

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})

const contentShow = keyframes({
  from: {
    opacity: 0,
    transform: 'translate(-50%, -48%) scale(0.96)',
  },
  to: {
    opacity: 1,
    transform: 'translate(-50%, -50%) scale(1)',
  },
})

export const dialogOverlay = style({
  backgroundColor: vars.color.overlay.dark,
  position: 'fixed',
  inset: 0,
  zIndex: vars.zIndex.modal,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  animation: `${fadeIn} 150ms cubic-bezier(0.16, 1, 0.3, 1)`,
})

export const dialogContent = style({
  backgroundColor: vars.color.background.elevated,
  borderRadius: vars.borderRadius.lg,
  boxShadow: vars.shadow.xl,
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '90vw',
  maxWidth: '450px',
  maxHeight: '85vh',
  padding: '24px',
  zIndex: vars.zIndex.modalContent,
  animation: `${contentShow} 150ms cubic-bezier(0.16, 1, 0.3, 1)`,
  ':focus': {
    outline: 'none',
  },
})

export const dialogTitle = style({
  margin: 0,
  fontWeight: vars.fontWeight.semibold,
  fontSize: vars.fontSize.h4,
  color: vars.color.text.primary,
  marginBottom: '16px',
})

export const dialogDescription = style({
  margin: 0,
  marginBottom: '16px',
  fontSize: vars.fontSize.bodySmall,
  lineHeight: vars.lineHeight.relaxed,
  color: vars.color.text.secondary,
})

export const dialogClose = style({
  position: 'absolute',
  top: '16px',
  right: '16px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: vars.borderRadius.base,
  width: '32px',
  height: '32px',
  color: vars.color.text.secondary,
  transition: `all ${vars.transition.base}`,
  cursor: 'pointer',
  border: 'none',
  backgroundColor: 'transparent',
  ':hover': {
    backgroundColor: vars.color.gray[100],
    color: vars.color.text.primary,
  },
  ':focus-visible': {
    outline: `2px solid ${vars.color.primary[500]}`,
    outlineOffset: '2px',
  },
})
