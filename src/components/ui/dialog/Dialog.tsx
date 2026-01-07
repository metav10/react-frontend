import { type JSX, type ReactNode } from 'react'

import * as DialogPrimitive from '@radix-ui/react-dialog'
import { Cross2Icon } from '@radix-ui/react-icons'

import { cn } from '@/lib/utils'

import {
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogOverlay,
  dialogTitle,
} from './Dialog.css'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogPortal = DialogPrimitive.Portal
export const DialogClose = DialogPrimitive.Close

export type DialogOverlayProps = DialogPrimitive.DialogOverlayProps

export const DialogOverlay = ({ className, ...props }: DialogOverlayProps): JSX.Element => (
  <DialogPrimitive.Overlay className={cn(dialogOverlay, className)} {...props} />
)

DialogOverlay.displayName = 'DialogOverlay'

export type DialogContentProps = DialogPrimitive.DialogContentProps & {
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
    <DialogPrimitive.Content className={cn(dialogContent, className)} {...props}>
      {children}
      {showClose && (
        <DialogPrimitive.Close className={dialogClose} aria-label="Close">
          <Cross2Icon />
        </DialogPrimitive.Close>
      )}
    </DialogPrimitive.Content>
  </DialogPortal>
)

DialogContent.displayName = 'DialogContent'

export type DialogTitleProps = DialogPrimitive.DialogTitleProps

export const DialogTitle = ({ className, ...props }: DialogTitleProps): JSX.Element => (
  <DialogPrimitive.Title className={cn(dialogTitle, className)} {...props} />
)

DialogTitle.displayName = 'DialogTitle'

export type DialogDescriptionProps = DialogPrimitive.DialogDescriptionProps

export const DialogDescription = ({ className, ...props }: DialogDescriptionProps): JSX.Element => (
  <DialogPrimitive.Description className={cn(dialogDescription, className)} {...props} />
)

DialogDescription.displayName = 'DialogDescription'
