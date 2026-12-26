import { useId, useState, useCallback } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { blank, example, fields, calculate, type Field } from "./core/layout"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function PalletCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(blank)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const entered = { ...blank }
    for (const key of fields)
      entered[key] = node.querySelector<HTMLInputElement>(
        'input[name="' + key + '"]'
      )!.value
    setInput(entered)
  }, [])
  const { errors, message, plan, capacity, layers, shipment } = calculate(
    input,
    lang
  )
  const format = new Intl.NumberFormat(lang).format
  const summary = plan
    ? [
        [m.capacity, format(capacity)],
        [m.layer, format(plan.total)],
        [
          m.pattern,
          plan.bands
            .map((b) => format(b.rows) + " × " + format(b.across))
            .join(" + "),
        ],
        [m.layers, format(layers)],
        ...(shipment
          ? [
              [m.needed, format(shipment.needed)],
              [m.last, format(shipment.last)],
            ]
          : []),
      ]
    : []
  const rtl = lang === "ar" || lang === "he"
  const copy = summary
    .map(([key, n]) => key + ": " + (rtl ? "\u2066" + n + "\u2069" : n))
    .join("\n")
  // Keep SVG tile sizes independent of the input unit.
  const scale = plan ? 1000 / Math.max(plan.length, plan.width) : 1
  function field(key: Field, label: string) {
    const error = errors.has(key)
    return (
      <div className="grid min-w-0 content-end gap-1.5" key={key}>
        <Label htmlFor={id + key} className="leading-snug">
          {label}
        </Label>
        <Input
          id={id + key}
          name={key}
          dir="ltr"
          inputMode={key === "quantity" ? "numeric" : "decimal"}
          autoComplete="off"
          className="h-11 min-w-0 px-2 tabular-nums md:text-base"
          required={key !== "quantity"}
          placeholder={example[key]}
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={error}
          aria-describedby={error ? id + "errors" : id + "hint"}
        />
      </div>
    )
  }
  const action = "min-h-10 h-auto max-w-full whitespace-normal"
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
        ref={hydrate}
      >
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {(["box", "deck"] as const).map((group) => (
          <fieldset key={group} className="min-w-0">
            <legend className="mb-2 font-medium">{m[group]}</legend>
            <div className="grid grid-cols-3 gap-2">
              {field(group === "box" ? "boxLength" : "deckLength", m.length)}
              {field(group === "box" ? "boxWidth" : "deckWidth", m.width)}
              {group === "box"
                ? field("height", m.height)
                : field("stack", m.stack)}
            </div>
          </fieldset>
        ))}
        {field("quantity", m.quantity)}
        {!!errors.size && (
          <div
            id={id + "errors"}
            role="alert"
            className="text-sm text-destructive"
          >
            {[...errors].some((key) => key !== "quantity") && (
              <p>{m.invalid}</p>
            )}
            {errors.has("quantity") && <p>{m.countError}</p>}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => setInput(example)}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!fields.some((k) => input[k])}
            onClick={() => setInput(blank)}
          >
            {m.clear}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.capacity}</span>
          {plan && (
            <ToolCopyButton
              key={copy}
              value={copy}
              className={action}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="grid gap-3 tabular-nums">
          {plan ? (
            <>
              <strong className="text-4xl">{format(capacity)}</strong>
              <dl className="grid gap-2 text-sm">
                {summary.slice(1).map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap justify-between gap-x-3"
                  >
                    <dt>{label}</dt>
                    <dd dir="ltr" className="font-medium">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m[message]}</p>
          )}
        </div>
        {plan && (
          <>
            <svg
              viewBox={`0 0 ${plan.length * scale} ${plan.width * scale}`}
              className="mx-auto max-h-52 w-full text-primary"
              role="img"
              aria-label={m.view}
            >
              <rect
                width="100%"
                height="100%"
                fill="currentColor"
                fillOpacity=".08"
                stroke="currentColor"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              {plan.bands.map(({ w: width, h: height, rows, across, y }, i) => {
                const w = width * scale,
                  h = height * scale
                const name = id + "band" + i
                return (
                  <g key={name} transform={`translate(0 ${y * scale})`}>
                    <defs>
                      <pattern
                        id={name}
                        patternUnits="userSpaceOnUse"
                        width={w}
                        height={h}
                      >
                        <rect
                          width={w}
                          height={h}
                          className={
                            i ? "fill-amber-400/40" : "fill-sky-400/40"
                          }
                          stroke="currentColor"
                          strokeWidth={Math.min(2, Math.min(w, h) / 8)}
                          vectorEffect="non-scaling-stroke"
                        />
                      </pattern>
                    </defs>
                    <rect
                      width={w * across}
                      height={h * rows}
                      fill={`url(#${name})`}
                    />
                  </g>
                )
              })}
            </svg>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        )}
      </div>
    </div>
  )
}
