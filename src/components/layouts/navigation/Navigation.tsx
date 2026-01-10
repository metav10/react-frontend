import { Button } from '@/components/ui'
import { PATHS } from '@/constants/paths'
import { Link } from '@/lib/external-components'

import * as styles from './Navigation.css'

export const Navigation = () => {
  return (
    <nav className={styles.nav}>
      <Link to={PATHS.HOME}>
        <Button variant="ghost" size="sm">
          Home
        </Button>
      </Link>
      <Link to={PATHS.ABOUT}>
        <Button variant="ghost" size="sm">
          About
        </Button>
      </Link>
    </nav>
  )
}
