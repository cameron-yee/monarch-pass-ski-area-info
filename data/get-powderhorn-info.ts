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
  const liftElements = $('i[class="groomed"]')
  liftElements.each((_i, elem) => {
    const text = $(elem).text().trim()
    const current = infoObject.liftInfo[text]

    if (typeof current === 'number') {
      infoObject.liftInfo[text] = current + 1
      return
    }

    infoObject.liftInfo[text] = 1
  })

  /**
   * Snow Report
   */
  const inElements = $('span:contains("in")')
  inElements.each((_i, elem) => {
    const text = $(elem).text().trim()
    if (text !== 'in') {
      return
    }

    const parentElement = $(elem).parent()
    const label = $(parentElement).prev().text()

    if (label) {
      infoObject.snowInfo[label] = parentElement.text()
    }
  })

  return infoObject
}
