import * as cheerio from 'cheerio'
import { ParseHtmlOptions, StandardSkiAreaInfo } from '@/types/ski-area'

export default async function getABasinInfo({ html }: ParseHtmlOptions): Promise<StandardSkiAreaInfo> {
  const $ = cheerio.load(html)
  const infoObject: StandardSkiAreaInfo = {
    liftInfo: {},
    snowInfo: {},
  }

  /**
   * Terrain and Lift Status elements
   */
  const liftStatus = $(
    '#lifts > div[class*="Widget_header"] > div[class*="Widget_titleStatContainer"]'
  )
    .text()
    .trim()

  const numberOutOfRegex = /^[A-Za-z]+(\d*\/\d*)\s[A-Za-z]+$/
  const [, liftsOpen] = liftStatus.match(numberOutOfRegex) ?? []

  const trailStatus = $(
    '#trail-7 > div[class*="Widget_header"] > div[class*="Widget_titleStatContainer"]'
  )
    .text()
    .trim()

  const [, trailsOpen] = trailStatus.match(numberOutOfRegex) ?? []

  infoObject.liftInfo = {
    Lifts: liftsOpen?.split("/").join(" / ") ?? "",
    Trails: trailsOpen?.split("/").join(" / ") ?? "",
  }

  /**
   * Snow Stats
   *
   * Reversing order so snow stats come above weather
   */
  $(
    'div[class*="Widget_container"] div[class*="WeatherWidget_currentComponent"] div[class*="WeatherCard_list"] p[class*="LabeledItem_component"]'
  )
    .toArray()
    .reverse()
    .forEach((elem) => {
    const text = $(elem).text().trim()
    const pieces = text.split(':')
    const [label, value] = pieces

    if (label && value) {
      infoObject.snowInfo[label] = value
    }
  })

  return infoObject
}
