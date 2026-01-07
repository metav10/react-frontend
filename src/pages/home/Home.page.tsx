import { FeatureList } from '@/components/common'

import { Counter } from './counter'
import { DemoButtons } from './demo-buttons'
import { DialogDemo } from './dialog-demo'
import * as styles from './Home.page.css'

const HOME_FEATURES = [
  'Vanilla-extract (Type-safe CSS)',
  'Radix UI Primitives (Unstyled, accessible)',
  'ESLint + Prettier (Code quality)',
  'Path aliases (@/ imports)',
  'Pre-commit validation',
]

export const Home = () => {
  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.title}>Radix UI + Vanilla Extract</h1>

      <p className={styles.subtitle}>Type-safe styling with Radix primitives</p>

      <div className={styles.buttonGroup}>
        <Counter />
        <DialogDemo />
      </div>

      <DemoButtons />

      <FeatureList features={HOME_FEATURES} />
    </div>
  )
}
