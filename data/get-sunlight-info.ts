import * as cheerio from 'cheerio'
import { ParseHtmlOptions, StandardSkiAreaInfo } from '@/types/ski-area'

export default async function getSunlightInfo({ html }: ParseHtmlOptions): Promise<StandardSkiAreaInfo> {
  const $ = cheerio.load(html)
  const infoObject: StandardSkiAreaInfo = {
    liftInfo: {},
    snowInfo: {},
  }

  /**
   * Lift Report
   */
  const liftQueries = [
    "Primo Chair",
    "Segundo Chair",
    "Tercero Chair",
  ]
  liftQueries.forEach((query) => {
    const spans = $(`span:contains("${query}")`)
    const target = spans[spans.length - 1]
    const status = $(target).next().text()
    infoObject.liftInfo[query] = status
  })

  /**
   * Snow Report
   */
  const snowQueries = [
    "Since 4PM",
    "Last 24 Hours",
    "Last 48 Hours",
    "Season Total",
  ]
  snowQueries.forEach((query) => {
    const spans = $(`span:contains("${query}")`)
    const target = spans[spans.length - 1]
    const amount = $(target).parent().next().text()
    infoObject.snowInfo[query] = amount
  })

  return infoObject
}
