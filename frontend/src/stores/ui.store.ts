import { create } from 'zustand'
import type { Category } from '../data/types'

interface UIState {
  sidebarOpen: boolean
  activeCategory: Category | null
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  setActiveCategory: (category: Category | null) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  activeCategory: null,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setActiveCategory: (category) => set({ activeCategory: category }),
}))
