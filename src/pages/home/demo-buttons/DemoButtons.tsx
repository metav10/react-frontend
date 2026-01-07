import { Button } from '@/components/ui'

import * as styles from './DemoButtons.css'

export const DemoButtons = () => {
  return (
    <div className={styles.container}>
      <Button variant="ghost" size="sm">
        Ghost Button
      </Button>
      <Button variant="danger" size="sm">
        Danger
      </Button>
      <Button variant="primary" size="lg">
        Large Button
      </Button>
    </div>
  )
}
