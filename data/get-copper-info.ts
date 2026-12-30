import {
  CopperLiftReport,
  CopperSkiAreaInfo,
  CopperSnowReport,
  CopperTrailReport,
  FetchDataOptions,
} from '@/types/ski-area'

interface HtmlApiResponse {
  html: string
}

async function fetchCopperAPI<T>(url: string, signal?: AbortSignal): Promise<T> {
  const params = new URLSearchParams({ url })
  const resp = await fetch(`/api/html?${params.toString()}`, { signal })

  if (!resp.ok) {
    throw new Error(`Copper Info: HTTP ${resp.status}`)
  }

  const data: HtmlApiResponse = await resp.json()
  return JSON.parse(data.html) as T
}

async function getCopperLiftReports(signal?: AbortSignal): Promise<CopperLiftReport[]> {
  const url = 'https://api.coppercolorado.com/api/v1/dor/drupal/lifts'
  return fetchCopperAPI<CopperLiftReport[]>(url, signal)
}

async function getCopperSnowReports(signal?: AbortSignal): Promise<CopperSnowReport[]> {
  const url = 'https://api.coppercolorado.com/api/v1/dor/drupal/snow-reports?sort=date&direction=desc'
  return fetchCopperAPI<CopperSnowReport[]>(url, signal)
}

async function getCopperTrailReports(signal?: AbortSignal): Promise<CopperTrailReport[]> {
  const url = 'https://api.coppercolorado.com/api/v1/dor/drupal/trails'
  return fetchCopperAPI<CopperTrailReport[]>(url, signal)
}

export default async function getCopperInfo(
  options?: FetchDataOptions
): Promise<CopperSkiAreaInfo> {
  const signal = options?.signal
  const [liftReports, snowReports, trailReports] = await Promise.all([
    getCopperLiftReports(signal),
    getCopperSnowReports(signal),
    getCopperTrailReports(signal),
  ])

  return {
    liftReports,
    snowReports,
    trailReports,
  }
}
