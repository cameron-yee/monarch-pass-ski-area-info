import * as cheerio from 'cheerio'
import { ParseHtmlOptions, StandardSkiAreaInfo } from '@/types/ski-area'

export default async function getPowderhornInfo({ html }: ParseHtmlOptions): Promise<StandardSkiAreaInfo> {
  const $ = cheerio.load(html)
  const infoObject: StandardSkiAreaInfo = {
    liftInfo: {},
    snowInfo: {},
  }

  /**
   * Lift Report
   */
  const liftElements = $('.pgri-clist__name')
  liftElements.each((_i, elem) => {
    const liftName = $(elem).text().trim()
    const status = $(elem).next().text().trim()

    if (liftName && status) {
      infoObject.liftInfo[liftName] = status
      return
    }
  })

  /**
   * Snow Report
   */
  const inElements = $('.pgri-stats .pgri-stat-n')
  inElements.each((_i, elem) => {
    const value = $(elem).text().trim()
    const label = $(elem).next().text().trim()

    if (label && value) {
      infoObject.snowInfo[label] = value
    }
  })

  return infoObject
}
