import {
  animationConversionLinks,
  animationFormatNames,
  animationLinkFormats,
} from "../../lib/animation-conversion-links"
import { cn } from "../../lib/utils"
import type { AnimationFormat } from "@workspace/raster-image/animation-conversion"

type Props = {
  language: string
  title: string
  source?: AnimationFormat
  exclude?: AnimationFormat
  onPreset?: (source: AnimationFormat, target: AnimationFormat) => boolean
}

export function AnimationRelatedLinks({
  language,
  title,
  source,
  exclude,
  onPreset,
}: Props) {
  const grouped = source === undefined
  const groups = source ? [source] : animationLinkFormats
  return (
    <nav aria-labelledby="related-animation-conversions" className="space-y-3">
      <h2
        id="related-animation-conversions"
        className="font-heading text-lg font-semibold"
      >
        {title}
      </h2>
      <div className={cn("grid gap-3", grouped && "sm:grid-cols-2")}>
        {groups.map((format) => (
          <div
            key={format}
            className={
              grouped
                ? "rounded-xl border border-border bg-muted/20 px-4 py-3"
                : undefined
            }
          >
            {grouped && (
              <h3 className="mb-1 font-medium">
                <bdi>{animationFormatNames[format]}</bdi>
              </h3>
            )}
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {animationConversionLinks(language, format, exclude).map(
                ({ target, label, href, preset }) => (
                  <li key={target}>
                    <a
                      className="inline-flex min-h-11 items-center rounded-sm text-sm underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      href={href}
                      onClick={
                        preset && onPreset
                          ? (event) => {
                              if (
                                event.button ||
                                event.metaKey ||
                                event.ctrlKey ||
                                event.shiftKey ||
                                event.altKey
                              )
                                return
                              if (onPreset(format, target))
                                event.preventDefault()
                            }
                          : undefined
                      }
                    >
                      <bdi dir="ltr">{label}</bdi>
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}
