import { MainLayout } from '@/layouts/MainLayout'
import { RootLayout } from '@/layouts/RootLayout'
import { Home } from '@/pages/Home'
import { createBrowserRouter } from 'react-router'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        element: <MainLayout />,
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
    ],
  },
])
