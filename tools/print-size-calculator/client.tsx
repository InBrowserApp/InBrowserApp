import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ArrowLeftRight } from "@workspace/ui/icons"
import {
  calculate,
  display,
  lengths,
  type Dimension,
  type Length,
  type Size,
} from "./size"
import type english from "./messages/en.json"
export type Messages = typeof english

function dimensions(
  width: string,
  height: string,
  unit: Dimension["unit"]
): Size {
  return { width: { text: width, unit }, height: { text: height, unit } }
}
const paper = [
  ["A4", 210, 297, "mm"],
  ["A3", 297, 420, "mm"],
  ["US Letter", 8.5, 11, "in"],
  ["4 × 6 in", 4, 6, "in"],
  ["5 × 7 in", 5, 7, "in"],
  ["8 × 10 in", 8, 10, "in"],
] as const
const images = [
  ["3000", "2400"],
  ["4032", "3024"],
  ["6000", "4000"],
] as const
const action = "h-auto min-h-10 whitespace-normal"

export default function PrintSizeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<"fromPixels" | "fromSize">("fromPixels")
  const [data, setData] = useState({
    fromPixels: dimensions("3000", "2400", "px"),
    fromSize: dimensions("210", "297", "mm"),
  })
  const [length, setLength] = useState<Length>("mm")
  const [ppi, setPpi] = useState("300")
  const size = data[mode]
  const pixels = mode === "fromPixels"
  const unit = pixels ? "px" : length
  const { errors, sizes, minimum, nearest } = calculate(size, ppi, lang)
  const primary = sizes?.[0] ?? minimum
  const { width, height } = size
  const source =
    width.text.trim() +
    (width.unit === height.unit ? "" : " " + width.unit) +
    " × " +
    height.text.trim() +
    " " +
    height.unit
  const copy = [
    source + " · " + ppi.trim() + " PPI",
    ...(sizes ?? []),
    minimum && m.minimum + ": " + minimum,
    nearest && m.nearest + ": " + nearest,
  ]
    .filter(Boolean)
    .join("\n")
  function update(next: Size) {
    setData({ ...data, [mode]: next })
  }
  function field(key: "width" | "height" | "resolution") {
    const resolution = key === "resolution"
    const integer = pixels && !resolution
    const error = errors[key]
    const inputId = id + key
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={inputId} className="block leading-snug">
          {m[key]} {!resolution && <bdi dir="ltr">({unit})</bdi>}
        </Label>
        <Input
          id={inputId}
          dir="ltr"
          autoComplete="off"
          inputMode={integer ? "numeric" : "decimal"}
          className="h-11 md:text-base"
          aria-invalid={error}
          aria-describedby={error ? inputId + "error" : undefined}
          value={resolution ? ppi : display(size[key], unit, lang)}
          onChange={(event) => {
            const text = event.target.value.replace(/\p{Bidi_Control}/gu, "")
            if (resolution) setPpi(text)
            else update({ ...size, [key]: { text, unit } })
          }}
        />
        {error && (
          <p
            id={inputId + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {integer ? m.integer : m.positive}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-5 rounded-xl border p-4 sm:p-5"
      >
        <div className="grid grid-cols-2 gap-2">
          {(["fromPixels", "fromSize"] as const).map((k) => (
            <Button
              key={k}
              variant={mode === k ? "default" : "outline"}
              className={action + " min-w-0"}
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {!pixels && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium">{m.unit}</span>
            <div
              role="group"
              aria-label={m.unit}
              className="flex gap-1 rounded-lg bg-muted p-1"
              dir="ltr"
            >
              {lengths.map((u) => (
                <Button
                  key={u}
                  variant={length === u ? "default" : "ghost"}
                  aria-pressed={length === u}
                  onClick={() => setLength(u)}
                >
                  {u}
                </Button>
              ))}
            </div>
          </div>
        )}
        <div className="grid grid-cols-[1fr_auto_1fr] gap-x-2 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("width")}
          <Button
            className="col-start-2 row-start-2 h-11"
            size="icon"
            variant="ghost"
            aria-label={m.swap}
            title={m.swap}
            onClick={() => update({ width: size.height, height: size.width })}
          >
            <ArrowLeftRight aria-hidden />
          </Button>
          {field("height")}
        </div>
        <div
          role="group"
          aria-label={m.presets}
          className="flex flex-wrap gap-2"
        >
          {pixels
            ? images.map(([w, h]) => (
                <Button
                  key={w}
                  size="sm"
                  variant="outline"
                  dir="ltr"
                  onClick={() => update(dimensions(w, h, "px"))}
                >
                  {w} × {h}
                </Button>
              ))
            : paper.map(([name, w, h, u]) => (
                <Button
                  key={name}
                  size="sm"
                  variant="outline"
                  dir="ltr"
                  onClick={() => {
                    setLength(u)
                    const format = new Intl.NumberFormat(lang, {
                      useGrouping: false,
                    })
                    update(dimensions(format.format(w), format.format(h), u))
                  }}
                >
                  {name}
                </Button>
              ))}
        </div>
        <div className="grid gap-3 border-t pt-4">
          {field("resolution")}
          <div className="flex flex-wrap gap-2">
            {["150", "300", "600"].map((n) => (
              <Button
                key={n}
                variant={ppi === n ? "secondary" : "outline"}
                size="sm"
                dir="ltr"
                aria-pressed={ppi === n}
                onClick={() => setPpi(n)}
              >
                {n} PPI
              </Button>
            ))}
          </div>
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-5">
        <div className="grid min-w-0 gap-4 tabular-nums" aria-live="polite">
          <h2 className="font-medium">{pixels ? m.physical : m.minimum}</h2>
          {primary ? (
            <>
              <strong className="text-2xl sm:text-3xl" dir="ltr">
                {primary}
              </strong>
              {sizes?.slice(1).map((value) => (
                <p
                  className="border-t pt-4 text-xl font-medium"
                  dir="ltr"
                  key={value}
                >
                  {value}
                </p>
              ))}
              {nearest && (
                <div className="grid gap-2 border-t pt-4">
                  <p>{m.nearest}</p>
                  <p dir="ltr" className="text-xl font-medium">
                    {nearest}
                  </p>
                </div>
              )}
              {minimum && (
                <p className="text-sm text-muted-foreground">{m.rounding}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {primary && (
          <ToolCopyButton
            className={action + " max-w-full justify-self-start"}
            key={copy}
            value={copy}
            disabled={!ready}
            variant="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
