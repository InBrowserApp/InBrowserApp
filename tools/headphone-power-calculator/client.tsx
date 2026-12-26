import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, example, type Reference } from "./core/power"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const units = { impedance: "Ω", target: "dB SPL", headroom: "dB" }

export default function HeadphonePowerCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { result, invalid } = calculate(input, lang)
  function quantity(n: number, unit: string, decimals?: number) {
    const size = Math.abs(n)
    if (decimals !== undefined && size >= 0.01)
      return (
        n.toLocaleString(lang, { maximumFractionDigits: decimals }) + " " + unit
      )
    return (
      n.toLocaleString(lang, {
        maximumSignificantDigits: 4,
        notation:
          size >= 1e8 || (size > 0 && size < 0.0001)
            ? "scientific"
            : "standard",
      }) +
      " " +
      unit
    )
  }
  const rows = result
    ? ([
        [m.required, quantity(result.required, "mW")],
        [m.voltage, quantity(result.voltage, "V")],
        [m.current, quantity(result.current, "mA")],
        [m.level, quantity(result.level, "dB SPL", 3)],
        [
          m.equivalent,
          quantity(
            result.equivalent,
            input.reference === "dB/V" ? "dB/mW" : "dB/V",
            2
          ),
        ],
      ] as const)
    : []
  const copy = [[m.impedance, input.impedance.trim() + " Ω"] as const, ...rows]
    .map(
      ([label, value]) =>
        label +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  function field(key: "sensitivity" | keyof typeof units) {
    const errorId = id + key + "Error"
    return (
      <div className="grid min-w-0">
        <Label className="mb-2 block self-end leading-snug" htmlFor={id + key}>
          {m[key]}{" "}
          {key !== "sensitivity" && (
            <bdi dir="ltr" className="whitespace-nowrap">
              ({units[key]})
            </bdi>
          )}
        </Label>
        <div className="flex gap-2">
          <Input
            className="h-11 min-w-0 tabular-nums md:text-base"
            required={key !== "headroom"}
            name={key}
            id={id + key}
            autoComplete="off"
            dir="ltr"
            inputMode="decimal"
            value={input[key]}
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={invalid[key]}
            aria-describedby={invalid[key] ? errorId : undefined}
          />
          {key === "sensitivity" && (
            <select
              dir="ltr"
              className="h-11 shrink-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
              aria-label={m.reference}
              value={input.reference}
              onChange={(e) =>
                setInput({ ...input, reference: e.target.value as Reference })
              }
            >
              <option>dB/mW</option>
              <option>dB/V</option>
            </select>
          )}
        </div>
        {invalid[key] && (
          <p
            id={errorId}
            role="alert"
            className="mt-2 text-sm text-destructive"
          >
            {key === "impedance"
              ? m.impedanceError
              : key === "headroom"
                ? m.headroomError
                : m.dbError}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("sensitivity")}
        {field("impedance")}
        <div className="grid grid-cols-2 gap-x-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("target")}
          {field("headroom")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          variant="outline"
          onClick={() => setInput(example)}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel} hidden={Object.values(invalid).some(Boolean)}>
        <div className={bar}>
          <h2 className="font-medium">{m.required}</h2>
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
        {result && <p className="text-sm text-muted-foreground">{m.notice}</p>}
      </section>
    </div>
  )
}
