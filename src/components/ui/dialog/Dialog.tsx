import { type JSX, type ReactNode } from 'react'

import {
  DialogBackdrop,
  DialogClose as BaseDialogClose,
  DialogDescription as BaseDialogDescription,
  DialogPopup,
  DialogPortal,
  DialogRoot,
  DialogTitle as BaseDialogTitle,
  DialogTrigger as BaseDialogTrigger,
  X,
  type DialogBackdropProps,
  type DialogDescriptionProps as BaseDialogDescriptionProps,
  type DialogPopupProps,
  type DialogTitleProps as BaseDialogTitleProps,
} from '@/lib/external-components'
import { cn } from '@/lib/utils'

import {
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogOverlay,
  dialogTitle,
} from './Dialog.css'

// Re-export Base UI Dialog components with consistent naming
export const Dialog = DialogRoot
export const DialogTrigger = BaseDialogTrigger
export const DialogClose = BaseDialogClose

// Base UI uses Backdrop instead of Overlay, but we keep the same API
export type DialogOverlayProps = DialogBackdropProps

export const DialogOverlay = ({ className, ...props }: DialogOverlayProps): JSX.Element => (
  <DialogBackdrop className={cn(dialogOverlay, className)} {...props} />
)

DialogOverlay.displayName = 'DialogOverlay'

// Base UI uses Popup instead of Content, but we keep the same API
export type DialogContentProps = DialogPopupProps & {
  children: ReactNode
  showClose?: boolean
}

export const DialogContent = ({
  className,
  children,
  showClose = true,
  ...props
}: DialogContentProps): JSX.Element => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPopup className={cn(dialogContent, className)} {...props}>
      {children}
      {showClose && (
        <BaseDialogClose className={dialogClose} aria-label="Close">
          <X size={16} />
        </BaseDialogClose>
      )}
    </DialogPopup>
  </DialogPortal>
)

DialogContent.displayName = 'DialogContent'

export type DialogTitleProps = BaseDialogTitleProps

export const DialogTitle = ({ className, ...props }: DialogTitleProps): JSX.Element => (
  <BaseDialogTitle className={cn(dialogTitle, className)} {...props} />
)

DialogTitle.displayName = 'DialogTitle'

export type DialogDescriptionProps = BaseDialogDescriptionProps

export const DialogDescription = ({ className, ...props }: DialogDescriptionProps): JSX.Element => (
  <BaseDialogDescription className={cn(dialogDescription, className)} {...props} />
)

DialogDescription.displayName = 'DialogDescription'
