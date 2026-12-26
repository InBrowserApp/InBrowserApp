import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import type Decimal from "decimal.js"
import {
  calculate,
  display,
  example,
  sizes,
  type Inputs,
  type Unit,
} from "./core/paper"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const pair =
  "grid grid-cols-2 gap-x-3 [&>div]:row-span-3 [&>div]:grid [&>div]:grid-rows-subgrid"
export default function PaperWeightCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [customUnit, setUnit] = useState<Unit>()
  const unit = customUnit ?? "mm"
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { invalid, result } = calculate(input, lang)
  const custom = input.size === "custom"
  function dimension(value: number) {
    return value.toLocaleString(lang, { useGrouping: false })
  }
  function selectSize(size: Inputs["size"]) {
    if (size === "custom" && !customUnit && input.size !== "custom") {
      const [w, h, u] = sizes[input.size]
      setUnit(u)
      setInput({
        ...input,
        size,
        width: { text: dimension(w), unit: u },
        height: { text: dimension(h), unit: u },
      })
    } else setInput({ ...input, size })
  }
  function amount(n: Decimal, suffix: string, maximumSignificantDigits = 7) {
    const notation = n.e < -5 || n.e >= 12 ? "scientific" : "standard"
    return (
      n
        .toNumber()
        .toLocaleString(lang, { notation, maximumSignificantDigits }) +
      " " +
      suffix
    )
  }
  const rows = result
    ? ([
        [m.total, amount(result.total, "g")],
        [m.single, amount(result.single, "g")],
        [m.area, amount(result.area, "m²")],
      ] as const)
    : []
  const equivalents = result
    ? [
        amount(result.kg, "kg"),
        amount(result.oz, "oz", 4),
        amount(result.lb, "lb", 4),
      ]
    : []
  const copy = rows
    .map(([label, text], i) => {
      const value = i === 0 ? [text, ...equivalents].join(" · ") : text
      return (
        label +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
      )
    })
    .join("\n")
  function field(key: "gsm" | "sheets" | "width" | "height") {
    const length = key === "width" || key === "height"
    const suffix = length ? unit : key === "gsm" ? "g/m²" : ""
    const error = id + key + "Error"
    return (
      <div className="min-w-0">
        <Label className="mb-2 block self-end leading-snug" htmlFor={id + key}>
          {m[key]}{" "}
          {suffix && (
            <bdi className="whitespace-nowrap" dir="ltr">
              ({suffix})
            </bdi>
          )}
        </Label>
        <Input
          name={key}
          id={id + key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          inputMode={key === "sheets" ? "numeric" : "decimal"}
          required
          autoComplete="off"
          value={length ? display(input[key], unit, lang) : input[key]}
          onChange={(e) => {
            const text = e.target.value.replace(/\p{Bidi_Control}/gu, "")
            setInput({ ...input, [key]: length ? { text, unit } : text })
          }}
          aria-invalid={invalid[key]}
          aria-describedby={invalid[key] ? error : undefined}
        />
        {invalid[key] && (
          <p role="alert" id={error} className="mt-2 text-sm text-destructive">
            {key === "sheets" ? m.whole : m.positive}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="grid grid-cols-1 gap-2">
          <Label htmlFor={id}>{m.size}</Label>
          <div className="flex min-w-0 gap-2">
            <select
              id={id}
              className={select + " flex-1"}
              dir={custom ? "auto" : "ltr"}
              value={input.size}
              onChange={(e) => selectSize(e.target.value as Inputs["size"])}
            >
              {Object.entries(sizes).map(([name, [width, height, u]]) => (
                <option key={name} value={name} dir="ltr">
                  {name} · {dimension(width)} × {dimension(height)} {u}
                </option>
              ))}
              <option value="custom" dir="auto">
                {m.custom}
              </option>
            </select>
            {custom && (
              <select
                dir="ltr"
                className={select + " shrink-0"}
                aria-label={m.unit}
                value={unit}
                onChange={(e) => setUnit(e.target.value as Unit)}
              >
                <option>mm</option>
                <option>cm</option>
                <option>in</option>
              </select>
            )}
          </div>
        </div>
        {custom && (
          <div className={pair}>
            {field("width")}
            {field("height")}
          </div>
        )}
        <div className={pair}>
          {field("gsm")}
          {field("sheets")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          variant="outline"
          onClick={() => {
            setInput(example)
            setUnit(undefined)
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel} hidden={Object.values(invalid).some(Boolean)}>
        <div className={bar}>
          <h2 className="font-medium">{m.total}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              disabled={!ready}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="tabular-nums">
          {rows[0] ? (
            <>
              <strong className="text-3xl font-semibold">
                <bdi dir="ltr">{rows[0][1]}</bdi>
              </strong>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-medium">
                {equivalents.map((value) => (
                  <bdi key={value} dir="ltr">
                    {value}
                  </bdi>
                ))}
              </div>
              <dl className="mt-4 divide-y border-t">
                {rows.slice(1).map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 py-2.5"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd dir="ltr" className="font-medium">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && <p className="text-sm text-muted-foreground">{m.note}</p>}
      </section>
    </div>
  )
}
