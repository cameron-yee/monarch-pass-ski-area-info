import { getBrowser } from "@/lib/browser"

async function fetchDynamicHTML({ url, waitUntilSelector }) {
  let browser
  try {
    browser = await getBrowser()
    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    })
    const page = await context.newPage()

    // block asset loading to speed up scraping
    await page.route("**/*", (route) => {
        const type = route.request().resourceType();
        const url = route.request().url();

        if (
          ["image", "stylesheet", "font", "media"].includes(type) ||
          url.includes("google-analytics") ||
          url.includes("googletagmanager") ||
          url.includes("doubleclick")
        ) {
          return route.abort()
        }

        return route.continue()
    })

    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 10000 })
    await page.locator(waitUntilSelector).waitFor({
      state: "visible",
      timeout: 10000
    })
    const html = await page.content({ includeShadow: false })

    return html
  } catch (err) {
    console.error(err)
    return ""
  } finally {
    if (browser) {
      try {
        await browser.close()
      } catch (err) {
        console.error(err.message)
      }
    }
  }
}

export default fetchDynamicHTML
