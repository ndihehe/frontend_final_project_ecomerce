'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { captureUtmFromUrl, getSavedUtm } from '@/services/tracker'
import type { UtmParams } from '@/types/api'

const UtmContext = createContext<UtmParams>({})

export function UtmProvider({ children }: { children: ReactNode }) {
  const [utm, setUtm] = useState<UtmParams>({})

  useEffect(() => {
    const captured = captureUtmFromUrl(window.location.search)
    setUtm(Object.keys(captured).length > 0 ? captured : getSavedUtm())
  }, [])

  return <UtmContext.Provider value={utm}>{children}</UtmContext.Provider>
}

export function useUtm() {
  return useContext(UtmContext)
}
