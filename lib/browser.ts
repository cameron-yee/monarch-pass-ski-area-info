import chromium from "@sparticuz/chromium"
import { Browser, chromium as playwright } from "playwright-core"

export async function getBrowser(): Promise<Browser> {
  const isDev = process.env.NODE_ENV === "development"

  if (isDev) {
    return playwright.launch({ headless: true })
  }

  return playwright.launch({
    args: chromium.args,
    executablePath: await chromium.executablePath(),
    headless: true,
  })
}
