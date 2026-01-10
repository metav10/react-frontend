import { FeatureList } from '@/components/common'
import { Button } from '@/components/ui'
import { PATHS } from '@/constants/paths'
import { Link } from '@/lib/external-components'

import * as styles from './About.page.css'

const ABOUT_FEATURES = [
  'React Router 7',
  'Pages system with colocated files',
  'Type-safe routing',
  'Clean folder structure',
]

export const About = () => {
  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.title}>About Page</h1>

      <p className={styles.description}>
        This is a demo page showing React Router integration
        <br />
        with the pages system.
      </p>

      <div className={styles.buttonContainer}>
        <Link to={PATHS.HOME}>
          <Button variant="primary" size="md">
            Go to Home
          </Button>
        </Link>
      </div>

      <FeatureList features={ABOUT_FEATURES} />
    </div>
  )
}
