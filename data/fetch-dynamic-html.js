import { getBrowser } from "@/lib/browser"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 60

async function fetchDynamicHTML({ url, waitUntilSelector }) {
  let browser
  try {
    browser = await getBrowser()
    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    })
    const page = await context.newPage()

    // block asset loading to speed up scraping
    await page.route("**/*.{png,jpg,jpeg,gif,webp,svg,css,woff,woff2}", (route) => {
      route.abort()
    })

    const resp = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 10000 })
    console.log("status", resp?.status)
    console.log("Body text:", await page.evaluate(() => document.body?.innerText?.slice(0, 500)))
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
    browser && browser.close()
  }
}

export default fetchDynamicHTML
