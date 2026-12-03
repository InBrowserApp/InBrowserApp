import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Slider } from "@workspace/ui/components/ui/slider"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { RotateCcw } from "@workspace/ui/icons"
import type { FontDetails } from "./font"
import type { Messages } from "./types"

function sampleText(points: Uint32Array) {
  const sample = "The quick brown fox\njumps over the lazy dog."
  if (
    Array.from(sample.replaceAll(/\s/g, "")).every((char) =>
      points.includes(char.codePointAt(0)!)
    )
  ) {
    return sample
  }
  return (
    Array.from(points.subarray(0, 45), (point) => String.fromCodePoint(point))
      .filter((character) => !/[\p{Cc}\p{Cf}\p{Z}]/u.test(character))
      .slice(0, 20)
      .join(" ") ||
    Array.from(points.subarray(0, 12), (point) =>
      String.fromCodePoint(point)
    ).join(" ")
  )
}

export function Specimen({
  font,
  family,
  lang,
  messages: m,
}: {
  font: FontDetails
  family: string
  lang: string
  messages: Messages
}) {
  const [text, setText] = useState(() => sampleText(font.points))
  const [settings, setSettings] = useState<Record<string, number>>({})
  const labelId = useId()
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const coordinates = font.axes.map(
    ({ tag, default: initial }) => `"${tag}" ${settings[tag] ?? initial}`
  )

  return (
    <div
      className={
        font.axes.length ? "grid gap-5 md:grid-cols-[minmax(0,1fr)_16rem]" : ""
      }
    >
      <div className="min-w-0 space-y-3">
        <label className="text-sm font-medium" htmlFor={labelId}>
          {m.previewText}
        </label>
        <Textarea
          id={labelId}
          dir="auto"
          className="max-h-96 min-h-40 resize-y bg-muted/20 p-4 sm:min-h-64 sm:p-5"
          placeholder={m.previewPlaceholder}
          value={text}
          onChange={(event) => setText(event.target.value)}
          style={{
            fontFamily: family,
            fontSize: "clamp(1.65rem, 4.1vw, 3.5rem)",
            lineHeight: 1.25,
            fontOpticalSizing: "none",
            fontVariationSettings: coordinates.length
              ? coordinates.join(", ")
              : undefined,
          }}
        />
      </div>
      {font.axes.length > 0 && (
        <section className="min-w-0 rounded-lg border p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h2 className="text-sm font-medium">{m.axes}</h2>
            <Button variant="ghost" size="sm" onClick={() => setSettings({})}>
              <RotateCcw aria-hidden="true" data-icon="inline-start" />
              {m.resetAxes}
            </Button>
          </div>
          <div className="mt-2 space-y-4">
            {font.axes.map((axis) => {
              const value = settings[axis.tag] ?? axis.default
              return (
                <div key={axis.tag} className="min-w-0 space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <bdi dir="auto" className="min-w-0 break-words">
                      {axis.name}
                      {axis.name !== axis.tag && (
                        <code
                          className="ms-1.5 text-xs text-muted-foreground"
                          dir="ltr"
                        >
                          {axis.tag}
                        </code>
                      )}
                    </bdi>
                    <span className="tabular-nums">{number.format(value)}</span>
                  </div>
                  {axis.min < axis.max && (
                    <>
                      <Slider
                        dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
                        thumbLabels={[axis.name]}
                        aria-valuetext={number.format(value)}
                        min={axis.min}
                        max={axis.max}
                        step={Math.min(1, (axis.max - axis.min) / 100)}
                        value={[value]}
                        onValueChange={([updated]) => {
                          if (updated !== undefined)
                            setSettings((previous) => ({
                              ...previous,
                              [axis.tag]: updated,
                            }))
                        }}
                      />
                      <div
                        className="flex justify-between text-xs text-muted-foreground tabular-nums"
                        aria-hidden="true"
                      >
                        <span>{number.format(axis.min)}</span>
                        <span>{number.format(axis.max)}</span>
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
