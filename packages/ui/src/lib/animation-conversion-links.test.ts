import { expect, test } from "vitest"
import {
  animationConversionLinks,
  animationLinkFormats,
} from "./animation-conversion-links"

test("links to six specific pages and every AVIF direction", () => {
  const links = animationLinkFormats.flatMap((format) =>
    animationConversionLinks("en", format)
  )
  expect(new Set(links.map(({ label }) => label)).size).toBe(12)
  expect(
    links.filter(({ href }) => href.includes("/animated-avif-converter/"))
  ).toHaveLength(6)
  expect(links.find(({ label }) => label === "WebP → APNG")?.href).toBe(
    "/tools/animated-webp-to-apng-converter/"
  )
})

test("keeps localized paths and the selected output when excluding the current converter", () => {
  expect(
    animationConversionLinks("ko", "gif", "apng").map(({ href }) => href)
  ).toEqual([
    "/ko/tools/gif-to-animated-webp-converter/",
    "/ko/tools/animated-avif-converter/?to=avif",
  ])
  expect(
    animationConversionLinks("ja", "avif").map(({ href }) => href)
  ).toEqual([
    "/ja/tools/animated-avif-converter/?to=gif",
    "/ja/tools/animated-avif-converter/?to=apng",
    "/ja/tools/animated-avif-converter/?to=webp",
  ])
})
