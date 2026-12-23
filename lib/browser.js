import { chromium } from "@sparticuz/chromium"
import { chromium as playwright } from "playwright-core"

export async function getBrowser() {
  const isDev = process.env.NODE_ENV === "development"

  if (isDev) {
    return playwright.launch({ headless: true })
  }

  if (typeof chromium.setGraphicsMode === "function") {
    chromium.setGraphicsMode = false
  }

  return playwright.launch({
    args: chromium.args,
    executablePath: await chromium.executablePath(),
    headless: true
  })
}
