import { Browser } from "playwright-core"
import { getBrowser } from "@/lib/browser"
import { FetchDynamicHtmlOptions } from "@/types/ski-area"

async function fetchDynamicHTML({ url, waitUntilSelector }: FetchDynamicHtmlOptions): Promise<string> {
  let browser: Browser | undefined
  try {
    browser = await getBrowser()
    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    })
    const page = await context.newPage()

    // block asset loading to speed up scraping
    await page.route("**/*", (route) => {
      const resourceType = route.request().resourceType()
      const requestUrl = route.request().url()

      if (
        ["image", "stylesheet", "font", "media"].includes(resourceType) ||
        requestUrl.includes("google-analytics") ||
        requestUrl.includes("googletagmanager") ||
        requestUrl.includes("doubleclick")
      ) {
        return route.abort()
      }

      return route.continue()
    })

    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 10000 })
    await page.locator(waitUntilSelector).waitFor({
      state: "visible",
      timeout: 10000,
    })
    const html = await page.content()

    return html
  } catch (err) {
    console.error(err)
    return ""
  } finally {
    if (browser) {
      await browser.close().catch((closeErr: unknown) => {
        console.error(closeErr)
      })
    }
  }
}

export default fetchDynamicHTML
