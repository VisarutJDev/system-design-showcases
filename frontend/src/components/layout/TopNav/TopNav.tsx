import { type FC } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { Icon } from '@/components/ui/Icon'
import { useUIStore } from '@/stores/ui.store'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Case Studies', to: '/showcases' },
  { label: 'Patterns', to: '/patterns' },
  { label: 'Community', to: '#', disabled: true },
]

export const TopNav: FC = () => {
  const toggleSidebar = useUIStore((s) => s.toggleSidebar)

  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-[#0e0e0e]/90 backdrop-blur-md border-b border-primary/10 shadow-nav-top">
      <div className="h-full flex items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link to="/" className="font-headline text-primary italic text-xl font-black tracking-wider glitch-hover transition-all">
          SYS_ARCH_PROTOCOL
        </Link>

        {/* Center nav — desktop only */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {navLinks.map((link) =>
            link.disabled ? (
              <span
                key={link.label}
                className="font-label text-xs uppercase tracking-widest text-on-surface-variant opacity-40 cursor-not-allowed select-none"
              >
                {link.label}
              </span>
            ) : (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'font-label text-xs uppercase tracking-widest transition-colors',
                    isActive
                      ? 'text-secondary border-b-2 border-secondary pb-0.5'
                      : 'text-on-surface-variant hover:text-on-surface'
                  )
                }
              >
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <button
            className="hidden md:inline-flex text-on-surface-variant hover:text-primary transition-colors p-1.5"
            aria-label="Settings"
          >
            <Icon name="settings" size="sm" />
          </button>
          <button
            className="hidden md:inline-flex text-on-surface-variant hover:text-primary transition-colors p-1.5"
            aria-label="Terminal"
          >
            <Icon name="terminal" size="sm" />
          </button>
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-on-surface-variant hover:text-primary transition-colors p-1.5"
            aria-label="Toggle menu"
            onClick={toggleSidebar}
          >
            <Icon name="menu" size="sm" />
          </button>
        </div>
      </div>
    </header>
  )
}
