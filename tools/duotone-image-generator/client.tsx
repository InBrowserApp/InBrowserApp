import { useId, useState } from "react"
import ImageEditor from "@tool/image-sharpener/editor"
import { duotoneRows, type Pair } from "./core/duotone"
import type english from "./messages/en.json"
export type Messages = typeof english

const pairs = [
  { shadow: "#23104f", highlight: "#ffbb57" },
  { shadow: "#062439", highlight: "#58f6cb" },
  { shadow: "#24114a", highlight: "#ff709f" },
  { shadow: "#082f95", highlight: "#fceac8" },
  { shadow: "#000000", highlight: "#ffffff" },
]
const swap = ({ shadow, highlight }: Pair) => ({
  shadow: highlight,
  highlight: shadow,
})

export default function DuotoneImageGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const group = useId()
  const [pair, setPair] = useState(pairs[0]!)
  const [reverse, setReverse] = useState(false)
  const colors = reverse ? swap(pair) : pair
  const controls = (
    <>
      <fieldset className="grid min-w-0 grid-cols-5 gap-2">
        <legend className="mb-2 text-sm font-medium">{m.presets}</legend>
        {pairs.map((p) => {
          const { shadow, highlight } = reverse ? swap(p) : p
          return (
            <input
              key={p.shadow}
              type="radio"
              name={group}
              aria-label={
                m.shadow + " " + shadow + ", " + m.highlight + " " + highlight
              }
              style={{
                backgroundImage:
                  "linear-gradient(135deg," +
                  shadow +
                  " 50%," +
                  highlight +
                  " 50%)",
              }}
              className="h-10 w-full min-w-0 cursor-pointer appearance-none rounded-md border forced-color-adjust-none checked:ring-2 checked:ring-foreground checked:ring-offset-2 checked:ring-offset-card focus-visible:outline-2 focus-visible:outline-offset-4 forced-colors:checked:ring-[Highlight] forced-colors:checked:ring-offset-[Canvas] forced-colors:focus-visible:outline-[CanvasText] forced-colors:focus-visible:outline-dashed"
              checked={
                pair.shadow === p.shadow && pair.highlight === p.highlight
              }
              onChange={() => setPair(p)}
            />
          )
        })}
      </fieldset>
      {(["shadow", "highlight"] as const).map((key) => (
        <label
          key={key}
          className="flex min-h-11 cursor-pointer flex-wrap items-center justify-between gap-2 text-sm font-medium"
        >
          {m[key]}
          <span className="flex items-center gap-2 font-mono" dir="ltr">
            <input
              type="color"
              aria-label={m[key]}
              value={colors[key]}
              className="size-11 cursor-pointer rounded-md border bg-card p-0.5"
              onChange={(e) => {
                const next = { ...colors, [key]: e.target.value }
                setPair(reverse ? swap(next) : next)
              }}
            />
            {colors[key].toUpperCase()}
          </span>
        </label>
      ))}
      <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          className="size-4 shrink-0 accent-primary"
          checked={reverse}
          onChange={(e) => setReverse(e.target.checked)}
        />
        {m.reverse}
      </label>
    </>
  )
  return (
    <ImageEditor
      lang={lang}
      messages={m}
      filter={{
        controls,
        reset: () => {
          setPair(pairs[0]!)
          setReverse(false)
        },
        initial: 100,
        max: 100,
        step: 1,
        suffix: "-duotone",
        format: (value, locale) =>
          (value / 100).toLocaleString(locale, { style: "percent" }),
        prepare: (source, amount) => duotoneRows(source, amount, colors),
      }}
    />
  )
}
