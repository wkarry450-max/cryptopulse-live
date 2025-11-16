import { create } from 'zustand'

interface ThemeState {
  theme: 'light' | 'dark'
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
}

// 从 localStorage 读取主题
const getStoredTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'dark'
  const stored = localStorage.getItem('cryptovista-theme')
  return (stored === 'light' || stored === 'dark') ? stored : 'dark'
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: getStoredTheme(),
  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === 'dark' ? 'light' : 'dark'
      localStorage.setItem('cryptovista-theme', newTheme)
      return { theme: newTheme }
    }),
  setTheme: (theme) => {
    localStorage.setItem('cryptovista-theme', theme)
    set({ theme })
  },
}))

