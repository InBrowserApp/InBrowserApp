import { Layers } from "@workspace/ui/icons"

import { blurDiameter, sensors } from "./optics"
import type { LensSettings } from "./optics"
import type English from "./messages/en.json"

type Messages = Pick<
  typeof English,
  "preview" | "focusHint" | "targets" | "withinRange" | "outsideRange"
>

const targets = [
  {
    key: "foreground",
    distance: 2,
    size: "w-[78%] max-w-32",
    accent: "bg-amber-300",
  },
  {
    key: "subject",
    distance: 4,
    size: "w-[67%] max-w-28",
    accent: "bg-cyan-300",
  },
  {
    key: "background",
    distance: 8,
    size: "w-[55%] max-w-24",
    accent: "bg-violet-300",
  },
] as const

export function FocusPreview({
  settings,
  messages: m,
  near,
  far,
  formatDistance,
  onSelectDistance,
}: {
  settings: LensSettings
  messages: Messages
  near: number
  far: number
  formatDistance: (distance: number) => string
  onSelectDistance: (distance: number) => void
}) {
  return (
    <section
      className="min-w-0 rounded-xl border border-white/10 bg-[#121c29] p-3 text-[#f1f5fb] sm:p-5"
      aria-label={m.preview}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Layers className="size-4 shrink-0" aria-hidden="true" />
          {m.preview}
        </h2>
        <p className="text-xs text-[#b8c6d9]">{m.focusHint}</p>
      </div>
      <div className="grid grid-cols-3 items-stretch gap-1.5 sm:gap-3">
        {targets.map(({ key, distance, size, accent }) => {
          const inside = distance >= near && distance <= far
          const blur = Math.min(
            22,
            (320 * blurDiameter(settings, distance)) /
              sensors[settings.format].width
          )
          return (
            <button
              key={key}
              type="button"
              aria-pressed={settings.focusDistance === distance}
              className="flex min-w-0 cursor-pointer flex-col items-center rounded-xl border border-white/10 bg-white/5 text-center transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:outline-none aria-pressed:border-cyan-200/80 aria-pressed:bg-white/10"
              onClick={() => onSelectDistance(distance)}
            >
              <div
                className="flex min-h-24 w-full items-center justify-center overflow-hidden rounded-t-xl bg-[#1c2a3b] sm:min-h-40"
                aria-hidden="true"
              >
                <div
                  className={`relative aspect-square overflow-hidden rounded-lg bg-[#f4eee2] shadow-lg ${size}`}
                  style={{ filter: `blur(${blur}px)` }}
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-1.5 ${accent}`}
                  />
                  <span className="absolute inset-[15%] rounded-full bg-[repeating-conic-gradient(#152030_0deg_12deg,#f4eee2_12deg_24deg)]" />
                  <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#152030]" />
                </div>
              </div>
              <span className="flex w-full flex-1 flex-col items-center gap-1 px-1.5 py-2.5">
                <span className="max-w-full text-sm leading-tight font-semibold wrap-anywhere">
                  {m.targets[key]}
                </span>
                <span dir="ltr" className="text-xs text-[#b8c6d9] tabular-nums">
                  {formatDistance(distance)}
                </span>
                <span className="max-w-full text-xs leading-tight wrap-anywhere text-[#dbe5f1]">
                  {inside ? m.withinRange : m.outsideRange}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
