import { useState } from 'react'

import { Button } from '@/components/ui'

import * as styles from './Counter.css'

export const Counter = () => {
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    setCount(count + 1)
  }

  const handleReset = () => {
    setCount(0)
  }

  return (
    <div className={styles.container}>
      <Button variant="primary" size="md" onClick={handleIncrement}>
        Count: {count}
      </Button>

      <Button variant="secondary" size="md" onClick={handleReset}>
        Reset
      </Button>
    </div>
  )
}
