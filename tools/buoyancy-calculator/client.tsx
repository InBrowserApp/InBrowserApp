/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import type { Decimal } from "decimal.js"
import { calculate, initial, example, units, type Field } from "./core/buoyancy"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function BuoyancyCalculator({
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
  const [unit, setUnit] = useState(initial)
  const { errors, result } = calculate(input, unit, lang)
  const closeForces = result?.floating?.balance.toSD(9).eq(result.force.toSD(9))
  function format(value: Decimal, suffix: "kg" | "N" | "%") {
    const percent = suffix === "%"
    const digits = suffix === "kg" ? 15 : suffix === "N" && closeForces ? 21 : 9
    const formatter = new Intl.NumberFormat(lang, {
      style: percent ? "percent" : "decimal",
      useGrouping: false,
      maximumSignificantDigits: digits,
      notation: value.lt(1e-5) || value.gte(1e10) ? "scientific" : "standard",
    })
    if (percent && value.toSD(digits).eq(1)) return "< " + formatter.format(1)
    const text = formatter.format(value.toFixed() as `${number}`)
    if (percent) return text
    return (value.sd() > digits ? "≈ " : "") + text + " " + suffix
  }
  const immersed = result
    ? ([
        [m.force, format(result.force, "N")],
        [m.displaced, format(result.displaced, "kg")],
      ] as const)
    : []
  const floating = result?.floating
    ? ([
        [m.fraction, format(result.floating.fraction, "%")],
        [m.balance, format(result.floating.balance, "N")],
      ] as const)
    : []
  const copy = result
    ? [
        m.immersed,
        ...immersed,
        ...(result.state === "optional"
          ? []
          : [m.released + " · " + m[result.state], ...floating]),
      ]
        .map((row) =>
          typeof row === "string"
            ? row
            : row[0] +
              " · " +
              (lang === "ar" || lang === "he"
                ? "\u2066" + row[1] + "\u2069"
                : row[1])
        )
        .join("\n")
    : ""
  function field(k: Field) {
    const error = errors.includes(k)
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + k}>{m[k]}</Label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + k}
            required={k !== "mass"}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
            aria-invalid={error}
            aria-describedby={
              id +
              k +
              "unit" +
              (k === "volume" ? " " + id + "hint" : "") +
              (error ? " " + id + k + "error" : "")
            }
            value={input[k]}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {k === "density" ? (
            <bdi dir="ltr" className="w-24 px-3" id={id + k + "unit"}>
              kg/m³
            </bdi>
          ) : (
            <>
              <span className="sr-only" id={id + k + "unit"}>
                {unit[k]}
              </span>
              <select
                dir="ltr"
                className="h-11 w-24 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
                aria-label={m[`${k}Unit`]}
                value={unit[k]}
                onChange={(e) => setUnit({ ...unit, [k]: e.target.value })}
              >
                {Object.keys(units[k]).map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + k + "error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  function metrics(rows: ReadonlyArray<readonly [string, string]>) {
    return (
      <dl className="grid min-w-0 gap-3 tabular-nums">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="flex flex-wrap items-center justify-between gap-2"
          >
            <dt className="text-sm">{label}</dt>
            <dd
              dir="ltr"
              className={
                label === m.force
                  ? "text-2xl font-semibold"
                  : "text-lg font-medium"
              }
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid gap-2">
          {field("volume")}
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
        <div className="grid gap-2">
          {field("density")}
          <div className="flex flex-wrap gap-2">
            {(["fresh", "sea"] as const).map((key) => (
              <Button
                key={key}
                size="sm"
                variant="outline"
                className={action}
                onClick={() =>
                  setInput({
                    ...input,
                    density: key === "fresh" ? "1000" : "1025",
                  })
                }
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </div>
        {field("mass")}
        <Button
          variant="ghost"
          size="sm"
          className={action + " justify-self-start"}
          onClick={() => {
            setInput(example)
            setUnit(initial)
            document.getElementById(id + "volume")?.focus()
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div
          className="grid min-w-0 gap-3"
          aria-live="polite"
          aria-atomic="true"
        >
          <h2 className="font-semibold">{m.immersed}</h2>
          {result ? (
            <>
              {metrics(immersed)}
              <h2 className="border-t pt-4 font-semibold">{m.released}</h2>
              {result.state === "optional" ? (
                <p className="text-sm text-muted-foreground">{m.optional}</p>
              ) : (
                <>
                  <p className="text-xl font-semibold">{m[result.state]}</p>
                  {result.floating ? (
                    metrics(floating)
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {result.state === "neutral" ? m.equal : m.down}
                    </p>
                  )}
                </>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {errors.length ? "—" : m.empty}
            </p>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          className={action + " justify-self-start"}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
