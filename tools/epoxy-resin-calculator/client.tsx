import { useEffect, useId, useState } from "react"
import type { Decimal } from "decimal.js"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  modes,
  ounces,
  units,
  type Field,
  type Mode,
} from "./core/resin"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 grid-cols-1 gap-4 rounded-xl border p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
export default function EpoxyResinCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const { mode, selected, values } = input
  const weight = mode === "weight"
  const basis = weight ? m.byWeight : m.byVolume
  const { errors, net, total, split } = calculate(input, lang)
  const n = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 6,
    useGrouping: false,
  }).format
  function row(key: "net" | "total" | "resin" | "hardener", d: Decimal) {
    return {
      key,
      primary: n(d.toNumber()) + (weight ? " g" : " mL"),
      secondary:
        n(d.div(weight ? ounces.weight : ounces.volume).toNumber()) +
        (weight ? " oz" : " US fl oz"),
    }
  }
  const totals = total ? [row("total", total)] : []
  if (total && net && !net.eq(total)) totals.push(row("net", net))
  const parts = split
    ? [row("resin", split.resin), row("hardener", split.hardener)]
    : []
  const ratio = values.resin.trim() + " : " + values.hardener.trim()
  const summary =
    total && split
      ? [
          basis,
          "\u2066" + ratio + "\u2069",
          ...[...totals, ...parts].map(
            ({ key, primary, secondary }) =>
              m[key] + "\n\u2066" + primary + " · " + secondary + "\u2069"
          ),
          m.note,
        ].join("\n")
      : ""
  function field(key: Field) {
    const error = errors[key]
    const label = key === "weight" || key === "volume" ? m.amount : m[key]
    const measure = key !== "resin" && key !== "hardener" && key !== "extra"
    return (
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {label}
          {key === "extra" && " (%)"}
        </label>
        <div className="flex gap-2">
          <Input
            id={id + key}
            className="h-11 md:text-base"
            required={key !== "extra"}
            placeholder={key === "extra" ? "0" : undefined}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            value={values[key]}
            onChange={(e) =>
              setInput({
                ...input,
                values: {
                  ...values,
                  [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                },
              })
            }
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "Error" : undefined}
          />
          {measure && (
            <select
              className={select + " shrink-0"}
              dir="ltr"
              value={selected[key]}
              aria-label={label + " · " + m.unit}
              onChange={(e) =>
                setInput({
                  ...input,
                  selected: { ...selected, [key]: e.target.value },
                })
              }
            >
              {Object.keys(units[key]).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + key + "Error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function amount({ key, primary, secondary }: ReturnType<typeof row>) {
    return (
      <div key={key}>
        <dt className="text-sm text-muted-foreground">{m[key]}</dt>
        <dd className="flex flex-wrap items-baseline gap-x-2">
          <bdi
            dir="ltr"
            className={
              key === "total" ? "text-2xl font-semibold" : "text-lg font-medium"
            }
          >
            {primary}
          </bdi>
          <bdi dir="ltr" className="text-sm text-muted-foreground">
            {secondary}
          </bdi>
        </dd>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid gap-1.5">
          <label htmlFor={id + "mode"} className="text-sm font-medium">
            {m.mode}
          </label>
          <select
            id={id + "mode"}
            value={mode}
            className={select + " w-full"}
            onChange={(e) => {
              const next = e.target.value as Mode
              const changed = weight !== (next === "weight")
              setInput({
                ...input,
                mode: next,
                values: changed
                  ? { ...values, resin: "", hardener: "" }
                  : values,
              })
            }}
          >
            {modes.map((key) => (
              <option value={key} key={key}>
                {m[key]}
              </option>
            ))}
          </select>
        </div>
        {mode === "volume" || mode === "weight" ? (
          field(mode)
        ) : (
          <>
            {mode === "rectangle" ? (
              <>
                {field("length")}
                {field("width")}
              </>
            ) : (
              field("diameter")
            )}
            {field("depth")}
            {field("extra")}
          </>
        )}
        <fieldset className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          <legend className="mb-2 font-medium">{basis}</legend>
          {field("resin")}
          {field("hardener")}
        </fieldset>
        <Button
          variant="outline"
          className="h-11 justify-self-start"
          onClick={() => setInput(example)}
        >
          <RotateCcw aria-hidden />
          {m.reset}
        </Button>
      </fieldset>
      <div className={panel + " bg-muted/30"}>
        <div role="status" className="grid gap-4 tabular-nums">
          {total && <dl className="grid gap-3">{totals.map(amount)}</dl>}
          {split ? (
            <div className="grid gap-3 border-t pt-4">
              <h2 className="font-semibold">
                {basis} ·{" "}
                <bdi className="inline-block max-w-full" dir="ltr">
                  {ratio}
                </bdi>
              </h2>
              <dl className="grid gap-3">{parts.map(amount)}</dl>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <ToolCopyButton
          key={summary}
          value={summary}
          variant="default"
          size="default"
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
    </div>
  )
}
