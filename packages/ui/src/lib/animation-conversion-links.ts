import type { AnimationFormat } from "@workspace/raster-image/animation-conversion"

export const animationLinkFormats = ["gif", "apng", "webp", "avif"] as const

export const animationFormatNames = {
  gif: "GIF",
  apng: "APNG",
  webp: "WebP",
  avif: "AVIF",
} satisfies Record<AnimationFormat, string>

const fixedRoutes: Record<
  AnimationFormat,
  Partial<Record<AnimationFormat, string>>
> = {
  gif: {
    apng: "gif-to-apng-converter",
    webp: "gif-to-animated-webp-converter",
  },
  apng: {
    gif: "apng-to-gif-converter",
    webp: "apng-to-animated-webp-converter",
  },
  webp: {
    gif: "animated-webp-to-gif-converter",
    apng: "animated-webp-to-apng-converter",
  },
  avif: {},
}

export function animationConversionLinks(
  language: string,
  source: AnimationFormat,
  exclude?: AnimationFormat
) {
  const prefix = language === "en" ? "/tools" : `/${language}/tools`
  return animationLinkFormats
    .filter((target) => target !== source && target !== exclude)
    .map((target) => {
      const slug = fixedRoutes[source][target]
      return {
        target,
        preset: !slug,
        label: `${animationFormatNames[source]} → ${animationFormatNames[target]}`,
        href: slug
          ? `${prefix}/${slug}/`
          : `${prefix}/animated-avif-converter/?to=${target}`,
      }
    })
}
