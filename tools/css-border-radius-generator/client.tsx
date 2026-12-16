import { useEffect, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { presets, radius } from "./core/radius"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function CssBorderRadiusGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [shape, setShape] = useState(presets.rounded)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { unit, x, y } = shape
  const linked = x.length === 1
  const css = radius(shape)
  const declaration = `border-radius: ${css};`
  function toggleLink() {
    const resize = (a: number[]) =>
      linked ? Array<number>(4).fill(a[0]!) : a.slice(0, 1)
    setShape({ unit, x: resize(x), y: y && resize(y) })
  }
  function sliders(axis: "x" | "y") {
    const values = shape[axis]
    if (!values) return null
    const title = axis === "x" ? m.horizontal : m.vertical
    const labels = linked ? [m.all] : [m.tl, m.tr, m.br, m.bl]
    return (
      <fieldset className="grid min-w-0 gap-2">
        {y && <legend className="mb-2 font-medium">{title}</legend>}
        {values.map((value, i) => (
          <label key={i} className="grid min-w-0 text-sm">
            <span className="flex flex-wrap justify-between gap-x-1">
              <span>{labels[i]}</span>
              <span dir="ltr" className="font-mono tabular-nums">
                {value}
                {unit}
              </span>
            </span>
            <input
              type="range"
              min="0"
              max="100"
              value={value}
              aria-label={labels[i]}
              aria-valuetext={value + unit}
              className="h-8 w-full min-w-0 cursor-pointer accent-primary"
              onChange={(e) =>
                setShape({
                  ...shape,
                  [axis]: values.map((v, j) =>
                    i === j ? e.currentTarget.valueAsNumber : v
                  ),
                })
              }
            />
          </label>
        ))}
      </fieldset>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="top-0 z-10 grid min-w-0 gap-2 rounded-xl border bg-card p-3 md:gap-4 md:p-5 [@media(min-height:38rem)]:sticky">
        <div className="grid place-items-center rounded-lg bg-muted/60 px-4 py-3 md:py-10">
          <div
            role="img"
            aria-label={m.preview}
            className="h-24 w-full max-w-80 bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-400 md:h-40"
            style={{ borderRadius: css }}
          />
        </div>
        <code dir="ltr" className="font-mono text-sm select-all">
          {declaration}
        </code>
        <ToolCopyButton
          key={declaration}
          disabled={!ready}
          value={declaration}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          size="default"
          variant="default"
          className="h-auto min-h-10 whitespace-normal"
        />
      </div>
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5 max-md:[&_button]:scroll-mt-72 max-md:[&_input]:scroll-mt-72"
      >
        <fieldset className="min-w-0">
          <legend className="mb-2 font-medium">{m.presets}</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(presets) as (keyof typeof presets)[]).map((k) => (
              <Button
                key={k}
                type="button"
                variant="outline"
                className="h-auto min-h-10 max-w-full whitespace-normal"
                onClick={() => setShape(presets[k])}
              >
                {m[k]}
              </Button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <label className="flex min-h-10 cursor-pointer items-center gap-2">
            <input
              className="size-4 shrink-0 accent-primary"
              type="checkbox"
              checked={linked}
              onChange={toggleLink}
            />
            {m.linked}
          </label>
          <div
            role="group"
            aria-label={m.unit}
            className="flex gap-1"
            dir="ltr"
          >
            {(["px", "%"] as const).map((u) => (
              <Button
                key={u}
                type="button"
                aria-pressed={u === unit}
                variant={u === unit ? "default" : "outline"}
                className="h-10 min-w-11"
                onClick={() => setShape({ ...shape, unit: u })}
              >
                {u}
              </Button>
            ))}
          </div>
        </div>
        <label className="flex min-h-8 cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={!!y}
            onChange={() => setShape({ unit, x, y: y ? undefined : x })}
          />
          {m.separate}
        </label>
        <div className={y ? "grid grid-cols-2 gap-4" : "grid"}>
          {sliders("x")}
          {sliders("y")}
        </div>
      </fieldset>
    </div>
  )
}
