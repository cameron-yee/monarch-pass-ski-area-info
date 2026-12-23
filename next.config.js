const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  fallbacks: {
    document: "/offline"
  }
})
/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["playwright-core", "@sparticuz/chromium"],
  outputFileTracingIncludes: {
    // Use "/**/*" to cover all pages and API routes, or scope to your specific route (e.g., "/api/scrape")
    "/**/*": ["./node_modules/@sparticuz/chromium/bin/**/*"],
  },
}

module.exports = withPWA(nextConfig)
