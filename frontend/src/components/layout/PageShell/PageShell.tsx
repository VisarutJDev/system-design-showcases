import { type FC } from 'react'
import { Outlet } from 'react-router-dom'
import { TopNav } from '../TopNav'
import { SideNav } from '../SideNav'
import { BottomNav } from '../BottomNav'
import { Footer } from '../Footer'

export const PageShell: FC = () => {
  return (
    <div className="min-h-screen bg-surface">
      <TopNav />
      <SideNav />
      <main className="lg:ml-64 pt-16 pb-16 md:pb-4 min-h-screen flex flex-col">
        <div className="flex-1 px-4 md:px-6 py-6 md:py-8">
          <Outlet />
        </div>
        <Footer />
      </main>
      <BottomNav />
    </div>
  )
}
