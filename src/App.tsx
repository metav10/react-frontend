import { Navigation } from '@/components/layouts/navigation'
import { PATHS } from '@/constants/paths'
import { BrowserRouter, Route, Routes } from '@/lib/external-components'
import { About } from '@/pages/about'
import { Home } from '@/pages/home'

export const App = () => {
  return (
    <BrowserRouter>
      <Navigation />

      <Routes>
        <Route path={PATHS.HOME} element={<Home />} />
        <Route path={PATHS.ABOUT} element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}
