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
        const res = await fetch(`/api/dynamic?${params.toString()}`, {
          signal: controller.signal,
          cache: "no-store",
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

  if (isLoading) {
    return <span>Loading...</span>
  }

  if (error) {
    return <span>{error}</span>
  }

  return (
    <SkiAreaCard {...props} data={data} />
  )
}
