'use client'

import React from 'react'
import classnames from 'classnames'

import OpenFilter from '@/components/open-filter'
import SkiAreaCard from '@/components/ski-area-card'
import SkiAreaCardSubTitle from '@/components/ski-area-card-sub-title'
import SkiAreaFilter from '@/components/ski-area-filter'
import ValuePair from '@/components/value-pair'
import DynamicSkiAreaCard from './dynamic-ski-area-card'
import { SkiAreaFilterMap } from '@/types/ski-area'

import getABasinInfo from '@/data/get-a-basin-info'
import getCopperInfo from '@/data/get-copper-info'
import getLovelandInfo from '@/data/get-loveland-info'
import getMonarchInfo from '@/data/get-monarch-info'
import getPowderhornInfo from '@/data/get-powderhorn-info'
import getPurgatoryInfo from '@/data/get-purgatory-info'
import getSunlightInfo from '@/data/get-sunlight-info'

const FILTER_DATA: SkiAreaFilterMap = {
  arapahoeBasin: { name: 'Arapahoe Basin' },
  loveland: { name: 'Loveland' },
  monarch: { name: 'Monarch' },
  powderhorn: { name: 'Powderhorn' },
  purgatory: { name: 'Purgatory' },
  sunlight: { name: 'Sunlight' },
  copper: { name: 'Copper Mountain' },
  skiCooper: { name: 'Ski Cooper' },
}

const ALL_AREA_FILTER_KEYS = Object.values(FILTER_DATA).map(({ name }) => name)

export default function SkiAreaUI() {
  const wrapperClassnames = classnames({ 'p-3 bg-gray-800 min-h-screen': true })
  const titleClassnames = classnames({ 'text-4xl mb-5 text-zinc-200': true })
  const infoBlockClassnames = classnames({ 'py-3 tracking-wider': true })

  const [areaFilter, setAreaFilter] = React.useState<string[]>(ALL_AREA_FILTER_KEYS)
  const [openFilter, setOpenFilter] = React.useState(false)

  const filterNotClosed = React.useCallback((value: string | number | undefined): boolean => {
    if (!openFilter) {
      return true
    }

    return String(value).toLowerCase() !== 'closed'
  }, [openFilter])

  /**
   * For Ski Cooper img urls
   */
  const today = new Date()
  const day = String(today.getDate()).padStart(2, '0')
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const year = today.getFullYear()

  const [skiCooperSnowInfo, setSkiCooperSnowInfo] = React.useState(
    `https://www.skicooper.com/wp-content/uploads/${year}/${month}/SNOW_CONDITIONS_${year}-${month}-${day}.jpg`
  )
  const [skiCooperRunInfo, setSkiCooperRunInfo] = React.useState(
    `https://www.skicooper.com/wp-content/uploads/${year}/${month}/REPORT_${year}-${month}-${day}.jpg`
  )

  return (
    <div className={wrapperClassnames}>
      <h1 className={titleClassnames}>Monarch Pass Ski Area Info</h1>
      <SkiAreaFilter data={FILTER_DATA} onFilter={setAreaFilter} />
      <OpenFilter setOpenFilter={setOpenFilter} openFilter={openFilter} />
      <DynamicSkiAreaCard
        apiEndpoint="/api/dynamic"
        url="https://www.arapahoebasin.com/snow-report"
        waitUntilSelector="#weather-and-conditions"
        parseInfo={getABasinInfo}
        filter={areaFilter}
        name="Arapahoe Basin"
        filterValues={[filterNotClosed]}
      />
      <DynamicSkiAreaCard
        apiEndpoint="/api/html"
        url="https://skiloveland.com/trail-lift-report/"
        parseInfo={getLovelandInfo}
        filter={areaFilter}
        name="Loveland"
        filterValues={[filterNotClosed]}
      />
      <DynamicSkiAreaCard
        apiEndpoint="/api/html"
        url="https://skimonarch.com/conditions/"
        parseInfo={getMonarchInfo}
        filter={areaFilter}
        name="Monarch"
        filterValues={[filterNotClosed]}
      />
      <DynamicSkiAreaCard
        apiEndpoint="/api/html"
        url="https://www.powderhorn.com/explore/conditions/weather-report.html"
        parseInfo={getPowderhornInfo}
        filter={areaFilter}
        name="Powderhorn"
        filterValues={[filterNotClosed]}
      />
      <DynamicSkiAreaCard
        apiEndpoint="/api/html"
        url="https://www.purgatory.ski/mountain/weather-conditions-webcams/snow-weather/"
        parseInfo={getPurgatoryInfo}
        filter={areaFilter}
        name="Purgatory"
        filterValues={[filterNotClosed]}
      />
      <DynamicSkiAreaCard
        apiEndpoint="/api/html"
        url="https://sunlightmtn.com/explore/mountain-status/"
        parseInfo={getSunlightInfo}
        filter={areaFilter}
        name="Sunlight"
        filterValues={[filterNotClosed]}
      />
      <DynamicSkiAreaCard
        fetchData={getCopperInfo}
        filter={areaFilter}
        name="Copper Mountain"
      >
        {(copperData) => (
          <>
            <SkiAreaCardSubTitle title="Snow Info" />
            <div className={infoBlockClassnames}>
              {Object.entries(copperData?.snowReports?.[0]?.computed || {}).map(([key, value]) => {
                return (
                  <ValuePair
                    key={key}
                    label={key.split('_').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ')}
                    value={value}
                  />
                )
              })}
            </div>
            <SkiAreaCardSubTitle title="Lift Info" />
            <div className={infoBlockClassnames}>
              <div className="pb-3 mb-3 border-b border-gray-900">
                <ValuePair
                  label="Lifts Open"
                  value={`${copperData?.liftReports?.reduce((acc, liftReport) => (acc + (liftReport.status === 'open' ? 1 : 0)), 0) ?? 0} out of ${copperData?.liftReports?.length ?? 0}`}
                />
              </div>
              {(copperData?.liftReports || []).map((liftReport) => {
                const { name, hours, status } = liftReport

                return (
                  <ValuePair
                    filterValues={[filterNotClosed]}
                    key={name}
                    label={name}
                    value={status}
                    subValues={status === 'open' ? [hours] : null}
                  />
                )
              })}
            </div>
            <SkiAreaCardSubTitle title="Trail Info" />
            <div className={infoBlockClassnames}>
              <div className="pb-3 mb-3 border-b border-gray-900">
                <ValuePair
                  label="Trails Open"
                  value={`${copperData?.trailReports?.reduce((acc, trailReport) => (acc + (trailReport.status === 'open' ? 1 : 0)), 0) ?? 0} out of ${copperData?.trailReports?.length ?? 0}`}
                />
              </div>
              {(copperData?.trailReports || []).map((trailReport) => {
                const { name, status, difficulty, season, sector } = trailReport

                if (season !== 'winter') {
                  return null
                }

                return (
                  <ValuePair
                    key={`${name}-${sector.name}`}
                    filterValues={[filterNotClosed]}
                    label={name}
                    value={status}
                    subValues={[
                      difficulty.split('_').map((word) => word[0].toUpperCase() + word.slice(1)).join(' '),
                      sector.name,
                    ]}
                  />
                )
              })}
            </div>
          </>
        )}
      </DynamicSkiAreaCard>
      <SkiAreaCard
        filter={areaFilter}
        name="Ski Cooper"
      >
        <SkiAreaCardSubTitle title="Snow Info" />
        <img
          src={skiCooperSnowInfo}
          onError={() => setSkiCooperSnowInfo(`https://www.skicooper.com/wp-content/uploads/${year}/${month}/SNOW_CONDITIONS_${year}-${month}-${day}-1.jpg`)}
          alt="Ski Cooper snow info"
        />
        <SkiAreaCardSubTitle title="Lift Info" />
        <img
          src={skiCooperRunInfo}
          onError={() => setSkiCooperRunInfo(`https://www.skicooper.com/wp-content/uploads/${year}/${month}/REPORT_${year}-${month}-${day}-1.jpg`)}
          alt="Ski Cooper run and lift info"
        />
      </SkiAreaCard>
    </div>
  )
}
