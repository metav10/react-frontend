import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui'

import * as styles from './DialogDemo.css'

export const DialogDemo = () => {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="md" />}>Open Dialog</DialogTrigger>
      <DialogContent>
        <DialogTitle>Base UI Dialog Example</DialogTitle>
        <DialogDescription>
          This is a dialog built with Base UI primitives and styled with vanilla-extract. It
          includes animations, accessibility features, and is fully customizable.
        </DialogDescription>
        <div className={styles.actions}>
          <DialogClose render={<Button variant="primary" size="sm" fullWidth />}>
            Confirm
          </DialogClose>
          <DialogClose render={<Button variant="ghost" size="sm" fullWidth />}>Cancel</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
