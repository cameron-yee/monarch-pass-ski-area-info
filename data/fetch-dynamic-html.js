import { getBrowser } from "@/lib/browser"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 60

async function fetchDynamicHTML({ url, waitUntilSelector }) {
  let browser
  try {
    browser = await getBrowser()
    const page = await browser.newPage()

    // block asset loading to speed up scraping
    await page.route("**/*.{png,jpg,jpeg,gif,webp,svg,css,woff,woff2}", (route) => {
      route.abort()
    })

    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 10000 })
    await page.locator(waitUntilSelector).waitFor({
      state: "visible",
      timeout: 10000
    })
    const html = await page.content({ includeShadow: false })

    return html
  } catch (err) {
    return ""
  } finally {
    browser && browser.close()
  }
}

export default fetchDynamicHTML
