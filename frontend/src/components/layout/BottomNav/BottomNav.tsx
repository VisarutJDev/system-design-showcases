import { type FC } from 'react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { Icon } from '@/components/ui/Icon'

const navItems = [
  { label: 'Home', to: '/', icon: 'home', end: true },
  { label: 'Architecture', to: '/showcases', icon: 'account_tree', end: false },
  { label: 'Patterns', to: '/patterns', icon: 'grid_view', end: false },
  { label: 'Security', to: '#', icon: 'security', end: false, disabled: true },
]

export const BottomNav: FC = () => {
  return (
    <nav
      className="fixed bottom-0 w-full bg-surface-container-low/95 backdrop-blur-lg z-50 flex md:hidden border-t border-primary/5"
      aria-label="Bottom navigation"
    >
      {navItems.map((item) =>
        item.disabled ? (
          <div
            key={item.label}
            className="flex-1 flex flex-col items-center gap-0.5 py-3 text-on-surface-variant opacity-30 cursor-not-allowed select-none"
          >
            <Icon name={item.icon} size="sm" />
            <span className="text-[8px] uppercase font-label tracking-wider">{item.label}</span>
          </div>
        ) : (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex-1 flex flex-col items-center gap-0.5 py-3 transition-colors',
                isActive ? 'text-secondary' : 'text-on-surface-variant'
              )
            }
          >
            <Icon name={item.icon} size="sm" />
            <span className="text-[8px] uppercase font-label tracking-wider">{item.label}</span>
          </NavLink>
        )
      )}
    </nav>
  )
}
