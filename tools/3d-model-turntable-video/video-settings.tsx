import { useId } from "react"
import { backgrounds, frames } from "./settings"
import type { ReactNode } from "react"
import type { Encoding } from "./encode"
import type Messages from "./messages/en.json"
import type { Settings } from "./settings"

export function VideoSettings({
  settings,
  update,
  encodings,
  encoding,
  chooseFormat,
  disabled,
  lang,
  messages: m,
}: {
  settings: Settings
  update: <K extends keyof Settings>(key: K, value: Settings[K]) => void
  encodings?: Encoding[]
  encoding?: Encoding
  chooseFormat: (format: Encoding["format"]) => void
  disabled: boolean
  lang: string
  messages: typeof Messages
}) {
  const labelId = useId()
  const seconds = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "second",
    unitDisplay: "short",
  })
  const number = new Intl.NumberFormat(lang)
  return (
    <section aria-labelledby={labelId} className="grid gap-3">
      <h2 id={labelId} className="text-base font-semibold">
        {m.settings}
      </h2>
      <fieldset
        disabled={disabled}
        className="grid min-w-0 grid-cols-2 items-end gap-3"
      >
        <Choice
          label={m.frame}
          value={settings.frame}
          change={(value) => update("frame", value as Settings["frame"])}
        >
          {(Object.keys(frames) as Settings["frame"][]).map((frame) => (
            <option key={frame} value={frame}>
              {m[frame]}
            </option>
          ))}
        </Choice>
        <Choice
          label={m.duration}
          value={settings.duration}
          change={(value) => update("duration", Number(value))}
        >
          {[4, 6, 10].map((duration) => (
            <option key={duration} value={duration}>
              {seconds.format(duration)}
            </option>
          ))}
        </Choice>
        <Choice
          label={m.background}
          value={settings.background}
          change={(value) =>
            update("background", value as Settings["background"])
          }
        >
          {(Object.keys(backgrounds) as Settings["background"][]).map(
            (background) => (
              <option key={background} value={background}>
                {m[background]}
              </option>
            )
          )}
        </Choice>
        <Choice
          label={m.elevation}
          value={settings.elevation}
          change={(value) => update("elevation", Number(value))}
        >
          {[0, 25, 45].map((elevation) => (
            <option key={elevation} value={elevation}>
              {number.format(elevation)}°
            </option>
          ))}
        </Choice>
        <Choice
          label={m.axis}
          value={settings.axis}
          change={(value) => update("axis", value as Settings["axis"])}
        >
          <option value="Y">Y</option>
          <option value="Z">Z</option>
        </Choice>
        {encoding && encodings && (
          <Choice
            label={m.format}
            value={encoding.format}
            change={(value) => chooseFormat(value as Encoding["format"])}
          >
            {encodings.map(({ format }) => (
              <option key={format} value={format}>
                {format === "mp4" ? "MP4" : "WebM"}
              </option>
            ))}
          </Choice>
        )}
      </fieldset>
    </section>
  )
}

function Choice({
  label,
  value,
  change,
  children,
}: {
  label: string
  value: string | number
  change: (value: string) => void
  children: ReactNode
}) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium wrap-anywhere">
      {label}
      <select
        value={value}
        className="min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 py-1 text-sm font-normal focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60"
        onChange={(event) => change(event.currentTarget.value)}
      >
        {children}
      </select>
    </label>
  )
}
