import { useEffect, useState } from "react"
import SkiAreaCard from "./ski-area-card"
import getABasinInfo from "@/data/get-a-basin-info"
import { useSkiAreaData } from "./ski-area-data-provider"

export default function DynamicSkiAreaCard({
  apiEndpoint = "/api/dynamic",
  children,
  fetchData,
  parseInfo = getABasinInfo,
  url,
  waitUntilSelector,
  ...props
}) {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const { setAreaData } = useSkiAreaData()
  const { name } = props

  useEffect(() => {
    const controller = new AbortController()
    setIsLoading(true)
    setError(null)

    async function loadData() {
      try {
        let info
        if (fetchData) {
          info = await fetchData({ signal: controller.signal })
        } else {
          const params = new URLSearchParams({ url })
          if (waitUntilSelector) {
            params.set("waitUntilSelector", waitUntilSelector)
          }
          const res = await fetch(`${apiEndpoint}?${params.toString()}`, {
            signal: controller.signal,
          })

          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          const { html } = await res.json()
          info = await parseInfo({ html })
        }

        if (!controller.signal.aborted) {
          setData(info)
          if (name) {
            setAreaData(name, info)
          }
        }
      } catch (err) {
        if (err?.name !== "AbortError") {
          setError(err?.message || "Error loading data")
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadData()

    return () => controller.abort()
  }, [apiEndpoint, fetchData, name, parseInfo, setAreaData, url, waitUntilSelector])

  const renderedChildren = typeof children === "function" ? children(data) : children

  return (
    <SkiAreaCard {...props} data={data} isLoading={isLoading} error={error}>
      {renderedChildren}
    </SkiAreaCard>
  )
}
