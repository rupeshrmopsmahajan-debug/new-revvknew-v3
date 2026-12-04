import { LenisScroll } from '@/components/ui/LenisScroll'
import { Home } from '@/pages/Home'
import { Suspense } from 'react'
import { createBrowserRouter, Outlet } from 'react-router'

export const router = createBrowserRouter([
  {
    element: (
      <>
        <LenisScroll />
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </>
    ),
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '*',
        lazy: async () => ({
          Component: (await import('@/pages/NotFound')).NotFound,
        }),
      },
    ],
  },
])
