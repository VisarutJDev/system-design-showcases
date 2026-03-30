import { lazy, Suspense, type FC } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { PageShell } from '@/components/layout/PageShell'
import { Spinner } from '@/components/ui/Spinner'

const HomePage = lazy(() => import('@/pages/HomePage').then(m => ({ default: m.HomePage })))
const ShowcasePage = lazy(() => import('@/pages/ShowcasePage').then(m => ({ default: m.ShowcasePage })))
const ShowcaseDetailPage = lazy(() => import('@/pages/ShowcaseDetailPage').then(m => ({ default: m.ShowcaseDetailPage })))
const PatternsPage = lazy(() => import('@/pages/PatternsPage').then(m => ({ default: m.PatternsPage })))
const PatternDetailPage = lazy(() => import('@/pages/PatternDetailPage').then(m => ({ default: m.PatternDetailPage })))

const PageFallback: FC = () => (
  <div className="flex items-center justify-center h-64">
    <Spinner size="lg" />
  </div>
)

const wrap = (Component: FC) => (
  <Suspense fallback={<PageFallback />}>
    <Component />
  </Suspense>
)

export const router = createBrowserRouter(
  [
    {
      element: <PageShell />,
      children: [
        { path: '/', element: wrap(HomePage) },
        { path: '/showcases', element: wrap(ShowcasePage) },
        { path: '/showcases/:id', element: wrap(ShowcaseDetailPage) },
        { path: '/patterns', element: wrap(PatternsPage) },
        { path: '/patterns/:id', element: wrap(PatternDetailPage) },
      ],
    },
  ],
  { basename: '/system-design-showcases' },
)
