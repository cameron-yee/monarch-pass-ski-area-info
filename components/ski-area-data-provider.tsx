'use client'

import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react'
import { SkiAreaInfo } from '@/types/ski-area'

interface SkiAreaDataContextValue {
  skiAreaData: Record<string, SkiAreaInfo>
  setAreaData: (name: string, data: SkiAreaInfo) => void
}

const SkiAreaDataContext = createContext<SkiAreaDataContextValue>({
  skiAreaData: {},
  setAreaData: () => {},
})

interface SkiAreaDataProviderProps {
  children: ReactNode
}

export function SkiAreaDataProvider({ children }: SkiAreaDataProviderProps) {
  const [skiAreaData, setSkiAreaData] = useState<Record<string, SkiAreaInfo>>({})

  const setAreaData = useCallback((name: string, data: SkiAreaInfo) => {
    setSkiAreaData((prev) => ({
      ...prev,
      [name]: data,
    }))
  }, [])

  const value = useMemo(
    () => ({ skiAreaData, setAreaData }),
    [skiAreaData, setAreaData]
  )

  return (
    <SkiAreaDataContext.Provider value={value}>
      {children}
    </SkiAreaDataContext.Provider>
  )
}

export function useSkiAreaData(): SkiAreaDataContextValue {
  return useContext(SkiAreaDataContext)
}
