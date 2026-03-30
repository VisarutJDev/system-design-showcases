import { type FC } from 'react'

export const Footer: FC = () => {
  return (
    <footer className="border-t border-primary/10 bg-surface-container-low py-2 px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-1 shadow-nav-bottom">
      <div className="flex gap-4">
        <span className="text-secondary text-[10px] font-body">UPTIME: 99.9%</span>
        <span className="text-secondary text-[10px] font-body">P95: 14MS</span>
        <span className="text-secondary text-[10px] font-body">NODES: 12_GRID</span>
      </div>
      <p className="text-secondary text-[10px] font-body text-right">
        © 2077 PRAGMA_TECH_ARCHIVE — ALL RIGHTS RESERVED
      </p>
    </footer>
  )
}
