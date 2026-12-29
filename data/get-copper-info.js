async function fetchCopperAPI(url, signal) {
  const params = new URLSearchParams({ url })
  const resp = await fetch(`/api/html?${params.toString()}`, { signal })

  if (!resp.ok) {
    throw new Error(`Copper Info: HTTP ${resp.status}`)
  }

  const { html } = await resp.json()
  return JSON.parse(html)
}

async function getCopperLiftReports(signal) {
  const url = 'https://api.coppercolorado.com/api/v1/dor/drupal/lifts'
  return fetchCopperAPI(url, signal)
}

async function getCopperSnowReports(signal) {
  const url = 'https://api.coppercolorado.com/api/v1/dor/drupal/snow-reports?sort=date&direction=desc'
  return fetchCopperAPI(url, signal)
}

async function getCopperTrailReports(signal) {
  const url = 'https://api.coppercolorado.com/api/v1/dor/drupal/trails'
  return fetchCopperAPI(url, signal)
}

export default async function getCopperInfo({ signal } = {}) {
  const [liftReports, snowReports, trailReports] = await Promise.all([
    getCopperLiftReports(signal),
    getCopperSnowReports(signal),
    getCopperTrailReports(signal)
  ])

  return {
    liftReports,
    snowReports,
    trailReports
  }
}
