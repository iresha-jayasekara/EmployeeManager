'use client'
import React, { createContext, useContext, useEffect, useState } from 'react'
import { loadFromBrowser, saveToBrowser } from '@/lib/browserStorage'

export type ViewMode = 'grid' | 'table'

const STORAGE_KEY = 'view-mode'

const ViewModeContext = createContext<{ viewMode: ViewMode; toggleViewMode: () => void }>({
  viewMode: 'grid',
  toggleViewMode: () => {},
})

export const useViewMode = () => useContext(ViewModeContext)

export function ViewModeProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  // Read after mounting, so the first render matches the server's HTML
  useEffect(() => {
    if (loadFromBrowser(STORAGE_KEY) === 'table') setViewMode('table')
  }, [])

  const toggleViewMode = () => {
    const next = viewMode === 'grid' ? 'table' : 'grid'
    setViewMode(next)
    saveToBrowser(STORAGE_KEY, next)
  }

  return <ViewModeContext.Provider value={{ viewMode, toggleViewMode }}>{children}</ViewModeContext.Provider>
}
