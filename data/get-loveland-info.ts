import * as cheerio from 'cheerio'
import { ParseHtmlOptions, StandardSkiAreaInfo } from '@/types/ski-area'

export default async function getLovelandInfo({ html }: ParseHtmlOptions): Promise<StandardSkiAreaInfo> {
  const $ = cheerio.load(html)
  const infoObject: StandardSkiAreaInfo = {
    liftInfo: {},
    snowInfo: {},
  }

  /**
   * Calculating open runs with icon elements
   */
  const openRuns = $('img[src$="icon_open.png"]').length - 1
  const closedRuns = $('img[src$="icon_closed.png"]').length - 1
  const totalRuns = openRuns + closedRuns
  infoObject.liftInfo['Open Runs'] = `${openRuns} / ${totalRuns}`

  /**
   * Lift Report
   */
  const liftInfoElements = $('h2[id^="tablepress-"]')
  liftInfoElements.each((_i, elem) => {
    const [label, value] = $(elem).text().split('-')
    if (label && value) {
      infoObject.liftInfo[label.trim()] = value.trim()
    }
  })

  /**
   * Snow Report
   */
  const snowTable = $('#tablepress-1')
  const labels: string[] = []
  snowTable
    .find('th')
    .contents()
    .each((_i, content) => {
      if ('data' in content && typeof content.data === 'string') {
        labels.push(content.data)
      }
    })

  const values: string[] = []
  snowTable
    .find('td')
    .contents()
    .each((_i, content) => {
      if ('data' in content && typeof content.data === 'string') {
        values.push(content.data)
      }
    })

  if (labels.length !== values.length) {
    console.warn('Error fetching Loveland snow info. Check scraping elements.')
    return infoObject
  }

  for (let i = 0; i < labels.length; i++) {
    infoObject.snowInfo[labels[i]] = values[i]
  }

  return infoObject
}
