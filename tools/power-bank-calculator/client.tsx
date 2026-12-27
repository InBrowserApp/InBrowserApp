/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type Decimal from "decimal.js"
import {
  calculate,
  example,
  activeKey,
  type Field,
  type Unit,
  type Battery,
} from "./energy"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function PowerBankCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(() => ({ ...example(lang), target: "" }))
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result, minimum } = calculate(input, lang)
  function field(key: Field) {
    const error = errors[key]
    const active = activeKey(key, input)
    const help = error
      ? m[error]
      : key === "efficiency"
        ? m.efficiencyHint
        : undefined
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="block self-end leading-snug">
          {m[key]}
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            dir="ltr"
            inputMode={key === "target" ? "numeric" : "decimal"}
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[active]}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => set({ ...input, [active]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={help ? id + key + "help" : undefined}
          />
          {(key === "bank" || key === "device") && (
            <select
              dir="ltr"
              className="h-11 rounded-lg border border-input bg-background px-2 text-base focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
              value={input[`${key}Unit`]}
              aria-label={m[key] + " · " + m.unit}
              onChange={(e) =>
                set({ ...input, [key + "Unit"]: e.target.value as Unit })
              }
            >
              <option>mAh</option>
              <option>Wh</option>
            </select>
          )}
        </div>
        {help && (
          <p
            id={id + key + "help"}
            role={error ? "alert" : undefined}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {help}
          </p>
        )}
      </div>
    )
  }
  function battery(key: Battery) {
    const needsVoltage = input[`${key}Unit`] === "mAh"
    return (
      <div
        className={
          needsVoltage
            ? "grid gap-3 sm:grid-cols-[3fr_2fr] md:grid-cols-1 lg:grid-cols-[3fr_2fr] [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
            : undefined
        }
      >
        {field(key)}
        {needsVoltage && field(`${key}V`)}
      </div>
    )
  }
  const format = (n: Decimal) =>
    new Intl.NumberFormat(lang, {
      maximumFractionDigits: Math.max(4, 3 - n.e),
    }).format(n.toString() as `${number}`)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  }).format
  const rows: [string, string][] = []
  if (result) {
    const extra = result.extra
    const share = extra.gte("0.9995")
      ? "> " + percent(0.999)
      : extra.gt(0) && extra.lt("0.001")
        ? "< " + percent(0.001)
        : percent(extra.toString() as `${number}`)
    rows.push(
      [m.extra, share],
      [m.stored, format(result.stored) + " Wh"],
      [m.usable, format(result.usable) + " Wh"],
      [m.perCharge, format(result.perCharge) + " Wh"]
    )
  }
  const capacity = minimum ? format(minimum) + " " + input.bankUnit : ""
  if (result && minimum) rows.push([m.minimum, capacity])
  const primary = result ? format(result.full) : capacity
  const title = result || !minimum ? m.full : m.minimum
  const inputs: [string, string][] = []
  for (const key of ["bank", "device"] as const) {
    const unit = input[`${key}Unit`]
    if (key === "device" || result)
      inputs.push([m[key], input[activeKey(key, input)].trim() + " " + unit])
    if (unit === "mAh") {
      const voltage = `${key}V` as const
      inputs.push([m[voltage], input[voltage].trim()])
    }
  }
  inputs.push([m.efficiency, input.efficiency.trim()])
  if (minimum) inputs.push([m.target, input.target.trim()])
  const copy = [...inputs, [title, primary], ...rows]
    .map(
      ([k, v]) =>
        k +
        ": " +
        (lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v)
    )
    .join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {battery("bank")}
        {battery("device")}
        {(input.bankUnit === "mAh" || input.deviceUnit === "mAh") && (
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        )}
        <div className="grid gap-4 border-t pt-4">
          {field("efficiency")}
          {field("target")}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => set(example(lang))}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() =>
              set({
                ...input,
                bank: "",
                bankWh: "",
                bankV: "",
                device: "",
                deviceWh: "",
                deviceV: "",
                efficiency: "",
                target: "",
              })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          <h2 className="font-medium">{title}</h2>
          {primary ? (
            <>
              <strong className="text-3xl">
                <bdi dir="ltr">{primary}</bdi>
              </strong>
              {result && (
                <dl className="grid gap-3">
                  {rows.map(([k, v]) => (
                    <div
                      key={k}
                      className={
                        "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1" +
                        (k === m.minimum ? " border-t pt-3" : "")
                      }
                    >
                      <dt className="text-sm text-muted-foreground">{k}</dt>
                      <dd className="text-lg font-medium">
                        <bdi dir="ltr">{v}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        {primary && (
          <ToolCopyButton
            key={copy}
            variant="default"
            className={action + " justify-self-start"}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </section>
    </div>
  )
}
