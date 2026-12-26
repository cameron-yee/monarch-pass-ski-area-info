import { useEffect, useState } from "react"
import SkiAreaCard from "./ski-area-card"
import getABasinInfo from "@/data/get-a-basin-info"

export default function DynamicSkiAreaCard({
  url,
  waitUntilSelector,
  ...props
}) {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading]= useState(true)
  const [error, setError]= useState(null)

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    async function loadData() {
      try {
        const params = new URLSearchParams({ url, waitUntilSelector })
        const EIGHT_HOURS = 8 * 60 * 60; // 28800 seconds
        const res = await fetch(`/api/dynamic?${params.toString()}`, {
          signal: controller.signal,
          next: { revalidate: EIGHT_HOURS },
        })

        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const { html } = await res.json()
        const info = await getABasinInfo({ html })
        setData(info);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Error loading data");
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadData()

    return () => controller.abort();

  }, [url, waitUntilSelector])

  return (
    <SkiAreaCard {...props} data={data} isLoading={isLoading} error={error} />
  )
}
