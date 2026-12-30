'use client'

import { InfoRecord, SkiAreaFilterEntry } from '@/types/ski-area'
import { useSkiAreaData } from './ski-area-data-provider'

function findSnowAmount(snowInfo: InfoRecord = {}): string | undefined {
  const found = Object.values(snowInfo).find((value) => {
    return (
      typeof value === 'string' &&
      (
        !value.includes(':') ||
        value.includes('”') ||
        value.includes('"') ||
        value.includes('in')
      )
    )
  })

  return typeof found === 'string' ? found : undefined
}

function parseInchesOfSnow(snowAmount: string | number | undefined): string | null {
  if (snowAmount === undefined) {
    return null
  }

  try {
    const snowAmountInt = parseInt(String(snowAmount), 10)
    if (isNaN(snowAmountInt)) {
      return null
    }
    return `${snowAmountInt}"`
  } catch {
    return null
  }
}

interface InchesOfSnowProps {
  name: string
  snowInfo?: InfoRecord
  areaData?: SkiAreaFilterEntry
}

export default function InchesOfSnow({ name, snowInfo, areaData }: InchesOfSnowProps) {
  const { skiAreaData } = useSkiAreaData()
  const resolvedData = skiAreaData[name] ?? areaData?.data

  let snowAmount: string | number | undefined = resolvedData?.snowReports?.[0]?.amount
  if (name !== 'Copper Mountain') {
    snowAmount = findSnowAmount(resolvedData?.snowInfo ?? snowInfo ?? {})
  }
  const inchesOfSnow = parseInchesOfSnow(snowAmount)
  if (inchesOfSnow === null) {
    return null
  }

  return (
    <span className="bg-gray-800 text-orange-300 p-2 rounded-md">
      {inchesOfSnow}
    </span>
  )
}
