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
      <DialogTrigger asChild>
        <Button variant="outline" size="md">
          Open Dialog
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Radix Dialog Example</DialogTitle>
        <DialogDescription>
          This is a dialog built with Radix UI primitives and styled with vanilla-extract. It
          includes animations, accessibility features, and is fully customizable.
        </DialogDescription>
        <div className={styles.actions}>
          <DialogClose asChild>
            <Button variant="primary" size="sm" fullWidth>
              Confirm
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="ghost" size="sm" fullWidth>
              Cancel
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
