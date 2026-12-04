import { LenisScroll } from '@/components/ui/LenisScroll'
import { Suspense } from 'react'
import { Outlet } from 'react-router'

export function RootLayout() {
  return (
    <>
      <LenisScroll />
      <Suspense fallback={null}>
        <Outlet />
      </Suspense>
    </>
  )
}
