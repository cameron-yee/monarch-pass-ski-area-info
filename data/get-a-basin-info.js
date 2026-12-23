import fetchDynamicHTML from '../data/fetch-dynamic-html'
import * as cheerio from 'cheerio'

export default async function getABasinInfo() {
  const html = await fetchDynamicHTML({
    url: 'https://www.arapahoebasin.com/snow-report',
    waitUntilSelector: '#weather-and-conditions'
  })
  const $ = cheerio.load(html)
  let infoObject = {}

  /**
    * Terrain and Lift Status elements
    */
  const liftStatus = $(
    '#lifts > div[class*="Widget_header"] > div[class*="Widget_titleStatContainer"]'
  )
    .text()
    .trim()

  const numberOutOfRegex = /^[A-Za-z]+(\d*\/\d*)\s[A-Za-z]+$/
  const [_, liftsOpen] = liftStatus?.match(numberOutOfRegex) ?? [];

  const trailStatus = $(
    '#trail-7 > div[class*="Widget_header"] > div[class*="Widget_titleStatContainer"]'
  )
    .text()
    .trim();

  const [__, trailsOpen] = trailStatus?.match(numberOutOfRegex) ?? [];

  infoObject.liftInfo = {
    Lifts: liftsOpen?.split("/").join(" / ") ?? "",
    Trails: trailsOpen?.split("/").join(" / ") ?? ""
  }

  /**
    * Snow Stats
    */
  infoObject.snowInfo = {}

  $(
    '#weather-and-conditions div[class*="SnowfallBannerWidget_snowfallBannerForecast"] > div[class*="SnowfallBannerWidget_forecastItem"]'
  ).each((i, elem) => {
    const value = $(elem).find('div').text().trim();
    const label = $(elem).find('h4').text().trim();

    infoObject.snowInfo[label] = value
  })

  return infoObject
}
