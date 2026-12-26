import { useState } from "react"
import ImageEditor from "@tool/image-sharpener/editor"
import { normalRows } from "./core/normal"
import type english from "./messages/en.json"
export type Messages = typeof english

const defaults = { directX: false, invert: false, wrap: false }
const sample = new URL("./assets/tiles.jpg", import.meta.url)

export default function NormalMapGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [options, setOptions] = useState(defaults)
  const controls = (
    <>
      <label className="grid min-w-0 gap-2 text-sm font-medium">
        {m.convention}
        <select
          className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base"
          dir="ltr"
          value={options.directX ? "dx" : "gl"}
          onChange={(e) =>
            setOptions({ ...options, directX: e.target.value === "dx" })
          }
        >
          <option value="gl">OpenGL (+Y)</option>
          <option value="dx">DirectX (−Y)</option>
        </select>
      </label>
      {(["invert", "wrap"] as const).map((k) => (
        <label
          key={k}
          className="flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium"
        >
          <input
            className="size-4 shrink-0 accent-primary"
            type="checkbox"
            checked={options[k]}
            onChange={(e) => setOptions({ ...options, [k]: e.target.checked })}
          />
          {m[k]}
        </label>
      ))}
    </>
  )
  return (
    <ImageEditor
      lang={lang}
      messages={m}
      filter={{
        sample,
        controls,
        reset: () => setOptions(defaults),
        initial: 8,
        neutral: -1,
        max: 20,
        step: 0.5,
        suffix: options.directX ? "-normal-dx" : "-normal-gl",
        format: (value, locale) => value.toLocaleString(locale),
        prepare: (source, amount) => normalRows(source, amount, options),
      }}
    />
  )
}
