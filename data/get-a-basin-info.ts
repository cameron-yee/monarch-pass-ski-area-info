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
   */
  $(
    '#weather-and-conditions div[class*="SnowfallBannerWidget_snowfallBannerForecast"] > div[class*="SnowfallBannerWidget_forecastItem"]'
  ).each((_i, elem) => {
    const value = $(elem).find('div').text().trim()
    const label = $(elem).find('h4').text().trim()

    infoObject.snowInfo[label] = value
  })

  return infoObject
}
