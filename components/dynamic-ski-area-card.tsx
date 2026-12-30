import { ReactNode, useEffect, useState } from 'react'
import SkiAreaCard, { SkiAreaCardProps } from './ski-area-card'
import getABasinInfo from '@/data/get-a-basin-info'
import { useSkiAreaData } from './ski-area-data-provider'
import { FetchDataOptions, ParseHtmlOptions, SkiAreaInfo } from '@/types/ski-area'

interface HtmlApiResponse {
  html: string
}

interface DynamicSkiAreaCardProps extends Omit<SkiAreaCardProps, 'children' | 'data' | 'error' | 'isLoading'> {
  apiEndpoint?: string
  children?: ReactNode | ((data: SkiAreaInfo | null) => ReactNode)
  fetchData?: (options: FetchDataOptions) => Promise<SkiAreaInfo>
  parseInfo?: (options: ParseHtmlOptions) => Promise<SkiAreaInfo>
  url?: string
  waitUntilSelector?: string
}

export default function DynamicSkiAreaCard({
  apiEndpoint = '/api/dynamic',
  children,
  fetchData,
  parseInfo = getABasinInfo,
  url,
  waitUntilSelector,
  ...props
}: DynamicSkiAreaCardProps) {
  const [data, setData] = useState<SkiAreaInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { setAreaData } = useSkiAreaData()
  const { name } = props

  useEffect(() => {
    const controller = new AbortController()
    setIsLoading(true)
    setError(null)

    async function loadData() {
      try {
        let info: SkiAreaInfo
        if (fetchData) {
          info = await fetchData({ signal: controller.signal })
        } else {
          if (!url) {
            throw new Error('Missing url prop')
          }
          const params = new URLSearchParams({ url })
          if (waitUntilSelector) {
            params.set('waitUntilSelector', waitUntilSelector)
          }
          const res = await fetch(`${apiEndpoint}?${params.toString()}`, {
            signal: controller.signal,
          })

          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          const body: HtmlApiResponse = await res.json()
          info = await parseInfo({ html: body.html })
        }

        if (!controller.signal.aborted) {
          setData(info)
          if (name) {
            setAreaData(name, info)
          }
        }
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message || 'Error loading data')
        } else if (!(err instanceof Error)) {
          setError('Error loading data')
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

  const renderedChildren = typeof children === 'function' ? children(data) : children

  return (
    <SkiAreaCard {...props} data={data} isLoading={isLoading} error={error}>
      {renderedChildren}
    </SkiAreaCard>
  )
}
