import { type FC } from 'react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { Icon } from '@/components/ui/Icon'
import { Badge } from '@/components/ui/Badge'
import { useUIStore } from '@/stores/ui.store'

const navItems = [
  { label: 'Architecture', to: '/', icon: 'account_tree', end: true },
  { label: 'Infrastructure', to: '/showcases', icon: 'dns', end: false },
  { label: 'Security', to: '/patterns', icon: 'security', end: false },
  { label: 'Scalability', to: '#', icon: 'trending_up', end: false, disabled: true },
  { label: 'Database', to: '#', icon: 'storage', end: false, disabled: true },
]

const SidebarContent: FC = () => (
  <div className="flex flex-col h-full">
    {/* Header */}
    <div className="px-4 py-4 border-b border-primary/5">
      <p className="text-primary italic font-black text-sm font-label tracking-wider">DATA_STREAMS</p>
      <p className="text-[10px] tracking-widest text-on-surface-variant font-label mt-0.5">V.2.0.77_STABLE</p>
    </div>

    {/* Nav items */}
    <nav className="flex-1 py-2" aria-label="Section navigation">
      {navItems.map((item) =>
        item.disabled ? (
          <div
            key={item.label}
            className="flex items-center gap-3 px-4 py-3 text-sm font-label tracking-wide text-on-surface-variant opacity-30 cursor-not-allowed select-none"
          >
            <Icon name={item.icon} size="sm" />
            {item.label}
          </div>
        ) : (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 text-sm font-label tracking-wide transition-all duration-200',
                isActive
                  ? 'bg-primary/10 border-r-4 border-primary text-primary font-bold'
                  : 'text-on-surface-variant hover:translate-x-1 hover:bg-surface-container-high hover:text-primary/80'
              )
            }
          >
            <Icon name={item.icon} size="sm" />
            {item.label}
          </NavLink>
        )
      )}
    </nav>

    {/* Profile card */}
    <div className="mx-3 mb-4 bg-surface-container-high chamfer-tr border-l-2 border-secondary p-3">
      <Badge variant="critical">ADMIN_ACTIVE</Badge>
      <p className="text-on-surface text-xs font-label mt-1">SYS.ARCH.USER_01</p>
      <p className="text-on-surface-variant text-[10px] font-label">#94829</p>
    </div>
  </div>
)

export const SideNav: FC = () => {
  const { sidebarOpen, setSidebarOpen } = useUIStore()

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 flex-col bg-surface-container-low z-40 pt-16 border-r border-primary/5">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <>
        {/* Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
        {/* Drawer */}
        <aside
          className={cn(
            'fixed left-0 top-0 h-full w-64 bg-surface-container-low z-40 flex flex-col pt-16 lg:hidden transform transition-transform duration-300',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          )}
          aria-label="Mobile navigation"
        >
          <SidebarContent />
        </aside>
      </>
    </>
  )
}
