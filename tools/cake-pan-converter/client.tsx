import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, RotateCcw } from "@workspace/ui/icons"
import { amount, measure, shapes, type Pan } from "./core/pan"
import type english from "./messages/en.json"

export type Messages = typeof english
const original: Pan = {
  shape: "round",
  unit: "cm",
  size: "20",
  width: "20",
  count: "1",
}
const replacement: Pan = { ...original, size: "24" }
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const label = "grid min-w-0 content-end gap-1.5 text-sm font-medium"
const control =
  "h-11 min-w-0 w-full rounded-md border border-input bg-background px-2 font-normal text-base dark:scheme-dark"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "min-h-10 h-auto max-w-full whitespace-normal"

export default function CakePanConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [from, setFrom] = useState(original)
  const [to, setTo] = useState(replacement)
  const [quantity, setQuantity] = useState("")
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const a = measure(from, lang)
  const b = measure(to, lang)
  const factor = a.cm2 && b.cm2 ? b.cm2 / a.cm2 : undefined
  const value = amount(quantity, lang)
  const badAmount = !!quantity.trim() && !value
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 6,
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumSignificantDigits: 6,
  })
  const multiplier = factor
    ? "× " + fmt.format(factor) + " (" + percent.format(factor) + ")"
    : "—"
  const scaled = value && factor ? fmt.format(value * factor) : "—"
  const lines = [m.factor + ": " + multiplier]
  if (value) lines.push(m.scaled + ": " + quantity.trim() + " → " + scaled)

  const copy = lines.join("\n")
  function panFields(
    side: "from" | "to",
    pan: Pan,
    update: (next: Pan) => void,
    measurement: ReturnType<typeof measure>
  ) {
    const { shape, unit } = pan
    const size =
      shape === "round" ? m.diameter : shape === "square" ? m.side : m.length
    function field(key: "size" | "width" | "count", title: string) {
      const invalid = measurement.invalid[key] && !!pan[key].trim()
      const fieldId = id + side + key
      return (
        <div className="grid min-w-0 content-start gap-1.5">
          <label className="text-sm font-medium" htmlFor={fieldId}>
            {title} {key !== "count" && <bdi dir="ltr">({unit})</bdi>}
          </label>
          <Input
            id={fieldId}
            className="h-11 md:text-base"
            dir="ltr"
            inputMode={key === "count" ? "numeric" : "decimal"}
            value={pan[key]}
            onChange={(e) => update({ ...pan, [key]: e.target.value })}
            aria-invalid={invalid}
            aria-describedby={invalid ? fieldId + "err" : undefined}
          />
          {invalid && (
            <p
              role="alert"
              id={fieldId + "err"}
              className="text-sm text-destructive"
            >
              {key === "count" ? m.whole : m.positive}
            </p>
          )}
        </div>
      )
    }
    return (
      <fieldset disabled={!ready} className={panel} aria-labelledby={id + side}>
        <div className={bar}>
          <h2 className="font-medium" id={id + side}>
            {m[side]}
          </h2>
          <span
            aria-hidden="true"
            className={
              "h-6 border-2 border-current bg-muted " +
              (shape === "round"
                ? "w-6 rounded-full"
                : shape === "square"
                  ? "w-6 rounded-sm"
                  : "w-9 rounded-sm")
            }
          />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(5rem,30%)] gap-3">
          <label className={label}>
            {m.shape}
            <select
              className={control}
              value={shape}
              onChange={(e) =>
                update({ ...pan, shape: e.target.value as Pan["shape"] })
              }
            >
              {shapes.map((s) => (
                <option key={s} value={s}>
                  {m[s]}
                </option>
              ))}
            </select>
          </label>
          <label className={label}>
            {m.unit}
            <select
              dir="ltr"
              className={control}
              value={unit}
              onChange={(e) =>
                update({ ...pan, unit: e.target.value as Pan["unit"] })
              }
            >
              <option>cm</option>
              <option>in</option>
            </select>
          </label>
        </div>
        <div
          className={
            "grid grid-cols-2 gap-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid " +
            (shape === "rectangle"
              ? "md:grid-cols-3 max-md:[&>div:last-child]:col-span-2"
              : "")
          }
        >
          {field("size", size)}
          {shape === "rectangle" && field("width", m.width)}
          {field("count", m.count)}
        </div>
        <div className={bar + " border-t pt-3 text-sm"}>
          <span className="text-muted-foreground">{m.area}</span>
          <bdi dir="ltr" className="font-medium tabular-nums">
            {measurement.area
              ? fmt.format(measurement.area) + " " + unit + "²"
              : "—"}
          </bdi>
        </div>
      </fieldset>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
        {panFields("from", from, setFrom, a)}
        {panFields("to", to, setTo, b)}
      </div>
      <div className={bar}>
        <Button
          disabled={!ready}
          className={button}
          variant="outline"
          onClick={() => {
            setFrom(to)
            setTo(from)
          }}
        >
          <ArrowLeftRight />
          {m.swap}
        </Button>
        <Button
          disabled={!ready}
          className={button}
          variant="ghost"
          onClick={() => {
            setFrom(original)
            setTo(replacement)
            setQuantity("")
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </div>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.factor}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !factor || badAmount}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        <output
          dir="ltr"
          aria-label={m.factor}
          className="text-3xl font-semibold tabular-nums"
        >
          {multiplier}
        </output>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid grid-cols-2 items-end gap-3 border-t pt-3">
          <label className={label}>
            {m.amount}
            <Input
              dir="ltr"
              inputMode="decimal"
              className="h-11 font-normal md:text-base"
              disabled={!ready}
              placeholder="200"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              aria-invalid={badAmount}
              aria-describedby={badAmount ? id + "bad" : id + "hint"}
            />
          </label>
          <div className={label}>
            {m.scaled}
            <output
              dir="ltr"
              aria-label={m.scaled}
              className="flex min-h-11 items-center rounded-md bg-muted px-3 text-lg tabular-nums"
            >
              {scaled}
            </output>
          </div>
        </div>
        {badAmount && (
          <p role="alert" id={id + "bad"} className="text-sm text-destructive">
            {m.positive}
          </p>
        )}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.sameUnit}
        </p>
      </section>
    </div>
  )
}
