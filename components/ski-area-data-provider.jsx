"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"

const SkiAreaDataContext = createContext({
  skiAreaData: {},
  setAreaData: () => {},
})

export function SkiAreaDataProvider({ children }) {
  const [skiAreaData, setSkiAreaData] = useState({})

  const setAreaData = useCallback((name, data) => {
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

export function useSkiAreaData() {
  return useContext(SkiAreaDataContext)
}
