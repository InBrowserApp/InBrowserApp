import { useState, useId, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  fields,
  targets,
  units,
  type Values,
  type Scales,
  type Target,
} from "./core/divider"
import type english from "./messages/en.json"
export type Messages = typeof english
const symbols = { vin: "Vin", out: "Vout", top: "R1", bottom: "R2", load: "RL" }
const defaults: Scales = { top: "kΩ", bottom: "kΩ", load: "kΩ" }
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"

function Circuit({ loaded, target }: { loaded: boolean; target: Target }) {
  const accent = "text-sky-700 dark:text-sky-400"
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 168"
      className="mx-auto w-full max-w-xs [direction:ltr]"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path d="M55 14H108V30 M108 66V80H228 M108 80V94 M108 130V151 M95 151h26 M99 156h18 M104 161h8" />
        <rect
          x="99"
          y="30"
          width="18"
          height="36"
          className={target === "top" ? accent : ""}
        />
        <rect
          x="99"
          y="94"
          width="18"
          height="36"
          className={target === "bottom" ? accent : ""}
        />
        <circle cx="108" cy="80" r="3" fill="currentColor" />
        {loaded && (
          <>
            <path d="M192 80V94 M192 130V142H108" />
            <rect x="183" y="94" width="18" height="36" />
            <circle cx="192" cy="80" r="3" fill="currentColor" />
            <circle cx="108" cy="142" r="3" fill="currentColor" />
          </>
        )}
      </g>
      <g className="fill-current text-base font-medium">
        <text x="18" y="19">
          Vin
        </text>
        <text x="236" y="85" className={target === "out" ? accent : ""}>
          Vout
        </text>
        <text x="67" y="54">
          R1
        </text>
        <text x="67" y="118">
          R2
        </text>
        {loaded && (
          <text x="212" y="118">
            RL
          </text>
        )}
      </g>
    </svg>
  )
}

export default function VoltageDividerCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const example: Values = {
    vin: "5",
    out: (2.5).toLocaleString(lang),
    top: "10",
    bottom: "10",
    load: "",
  }
  const [values, setValues] = useState(example)
  const [scales, setScales] = useState(defaults)
  const [target, setTarget] = useState<Target>("out")
  const { result, error, invalid } = calculate(values, scales, target, lang)
  const loaded = !!values.load.trim()
  const rows = [
    target,
    ...(loaded ? ["unloaded" as const] : []),
    "current" as const,
  ]
  const copy = result
    ? [
        ...fields
          .filter((key) => key !== "load" || loaded)
          .map((key) => {
            const value =
              key === "vin"
                ? values.vin.trim() + " V"
                : key === "load"
                  ? values.load.trim() + " " + scales.load
                  : result[key]
            return symbols[key] + " = " + value
          }),
        ...(loaded ? [m.unloaded + ": " + result.unloaded] : []),
        m.current + ": " + result.current,
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready} aria-label={m.solve}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.solve}</h2>
          <div className="flex gap-1 rounded-lg bg-muted p-1" dir="ltr">
            {targets.map((key) => (
              <Button
                type="button"
                size="sm"
                key={key}
                className={action}
                variant={target === key ? "default" : "ghost"}
                aria-pressed={target === key}
                onClick={() => setTarget(key)}
              >
                {symbols[key]}
              </Button>
            ))}
          </div>
        </div>
        {fields
          .filter((key) => key !== target)
          .map((key) => {
            const resistor = key !== "vin" && key !== "out"
            const bad = invalid.includes(key)
            return (
              <div key={key} className="grid min-w-0 gap-2">
                <Label htmlFor={id + key} className="block leading-snug">
                  {m[key]} <bdi dir="ltr">({symbols[key]})</bdi>
                </Label>
                <div className="flex min-w-0 items-center gap-2">
                  <Input
                    type="text"
                    autoComplete="off"
                    dir="ltr"
                    inputMode="decimal"
                    id={id + key}
                    value={values[key]}
                    placeholder={key === "load" ? m.open : undefined}
                    className="h-11 min-w-0 md:text-base"
                    aria-invalid={bad}
                    aria-describedby={
                      bad
                        ? id + "error"
                        : key === "load"
                          ? id + "note"
                          : undefined
                    }
                    onChange={(e) =>
                      setValues({ ...values, [key]: e.target.value })
                    }
                  />
                  {resistor ? (
                    <select
                      dir="ltr"
                      aria-label={symbols[key] + " " + m.unit}
                      className="h-11 w-20 shrink-0 rounded-lg border border-input bg-background px-2"
                      value={scales[key]}
                      onChange={(e) =>
                        setScales({ ...scales, [key]: e.target.value })
                      }
                    >
                      {units.map((u) => (
                        <option key={u}>{u}</option>
                      ))}
                    </select>
                  ) : (
                    <span className="w-20 shrink-0 px-2">V</span>
                  )}
                </div>
              </div>
            )
          })}
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        <p id={id + "note"} className="text-sm text-muted-foreground">
          {m.note}
        </p>
        <Button
          type="button"
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => {
            setValues(example)
            setScales(defaults)
            setTarget("out")
          }}
        >
          {m.reset}
        </Button>
      </fieldset>
      <div className={panel + " bg-muted/30"}>
        <Circuit loaded={loaded} target={target} />
        <dl className="grid gap-4 tabular-nums" aria-live="polite">
          {rows.map((key) => (
            <div
              key={key}
              className={
                key === target
                  ? "grid gap-2"
                  : "flex flex-wrap items-center justify-between gap-2 border-t pt-4"
              }
            >
              <dt className="font-medium">
                {m[key]}{" "}
                {key === target && <bdi dir="ltr">({symbols[target]})</bdi>}
              </dt>
              <dd
                dir="ltr"
                className={
                  key === target
                    ? "text-3xl font-semibold"
                    : "text-xl font-semibold"
                }
              >
                {result?.[key] ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
        {!result && !error && (
          <p className="text-sm text-muted-foreground">{m.prompt}</p>
        )}
        <ToolCopyButton
          className={action + " justify-self-start"}
          key={copy}
          variant="default"
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </div>
  )
}
