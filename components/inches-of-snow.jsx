"use client"

import { useSkiAreaData } from "./ski-area-data-provider"

function findSnowAmount(snowInfo = {}) {
  return Object.values(snowInfo).find((value) => {
    return (
      typeof value === "string" &&
      (
        !value.includes(":") ||
        value.includes('”') ||
        value.includes('"') ||
        value.includes("in")
      )
    )
  })
}

function parseInchesOfSnow(snowAmount) {
  try {
    const snowAmountInt = parseInt(snowAmount, 10)
    if (isNaN(snowAmountInt)) {
      return null
    }
    return `${snowAmountInt}"`
  } catch {}

  return null
}

export default function InchesOfSnow({ name, snowInfo, areaData }) {
  const { skiAreaData } = useSkiAreaData()
  const resolvedData = skiAreaData[name] ?? areaData?.data

  let snowAmount = resolvedData?.snowReports?.[0]?.amount
  if (name !== "Copper Mountain") {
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
