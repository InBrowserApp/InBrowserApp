import { useState } from "react"
import ImageEditor from "@tool/image-sharpener/editor"
import { halftoneRows, defaults } from "./core/halftone"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function HalftoneImageGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [colors, setColors] = useState(defaults)
  const controls = (["ink", "paper"] as const).map((key) => (
    <label
      key={key}
      className="flex cursor-pointer flex-wrap items-center justify-between gap-2 text-sm font-medium"
    >
      {m[key]}
      <span className="flex items-center gap-2 font-mono" dir="ltr">
        <input
          type="color"
          aria-label={m[key]}
          value={colors[key]}
          className="size-11 cursor-pointer rounded-md border bg-card p-0.5"
          onChange={(e) => setColors({ ...colors, [key]: e.target.value })}
        />
        {colors[key].toUpperCase()}
      </span>
    </label>
  ))
  return (
    <ImageEditor
      lang={lang}
      messages={m}
      filter={{
        controls,
        reset: () => setColors(defaults),
        min: 4,
        max: 48,
        initial: 12,
        step: 1,
        suffix: "-halftone",
        format: (value, locale) => value.toLocaleString(locale) + " px",
        prepare: (source, spacing) => halftoneRows(source, spacing, colors),
      }}
    />
  )
}
