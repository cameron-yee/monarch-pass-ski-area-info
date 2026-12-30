import { ReactNode, useCallback, useState } from 'react'
import classnames from 'classnames'
import { FilterValueFn, SkiAreaInfo } from '@/types/ski-area'

import InfoBlock from './info-block'
import SkiAreaCardTitle from './ski-area-card-title'
import SkiAreaCardSubTitle from './ski-area-card-sub-title'

export interface SkiAreaCardProps {
  children?: ReactNode
  data?: SkiAreaInfo | null
  error?: string | null
  isLoading?: boolean
  filter: string[]
  filterValues?: FilterValueFn[]
  name: string
}

export default function SkiAreaCard({
  children,
  data = {},
  error,
  isLoading,
  filter,
  filterValues,
  name,
}: SkiAreaCardProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const toggleIsExpanded = useCallback(() => setIsExpanded((current) => !current), [])

  if (!data && !isLoading && !error) {
    return null
  }

  const resolvedData: SkiAreaInfo = data ?? { liftInfo: {}, snowInfo: {} }

  const areaWrapperClassnames = classnames({ 'bg-gray-600 p-3 mb-5 rounded shadow-lg': true })
  const expandableClassNames = classnames({ 'max-h-0 overflow-hidden': !isExpanded })
  const textClassNames = classnames({ 'text-gray-300': true })

  const { liftInfo, snowInfo } = resolvedData

  if (!filter.includes(name)) {
    return null
  }

  return (
    <div className={areaWrapperClassnames}>
      <SkiAreaCardTitle title={name} onClick={toggleIsExpanded} isExpanded={isExpanded} />
      {isLoading && (
        <div className={expandableClassNames}>
          <span className={textClassNames}>Loading...</span>
        </div>
      )}
      {!isLoading && !error && !children && (
        <div className={expandableClassNames}>
          <SkiAreaCardSubTitle title="Snow Info" />
          <InfoBlock infoBlock={snowInfo} filterValues={filterValues} />
          <SkiAreaCardSubTitle title="Lift Info" />
          <InfoBlock infoBlock={liftInfo} filterValues={filterValues} />
        </div>
      )}
      {!isLoading && !error && children && (
        <div className={expandableClassNames}>
          {children}
        </div>
      )}
      {error && (
        <div className={expandableClassNames}>
          <span className={textClassNames}>{error}</span>
        </div>
      )}
    </div>
  )
}
