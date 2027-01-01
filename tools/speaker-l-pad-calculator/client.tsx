import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { calculate, example, type Mode, type Field } from "./core/pad"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 min-w-0 max-w-full whitespace-normal"
const symbols = { series: "R1", shunt: "R2", driver: "Z" }
const units = {
  load: "Ω",
  series: "Ω",
  shunt: "Ω",
  input: "Ω",
  loss: "dB",
  power: "W",
}
function Circuit() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 132"
      className="mx-auto w-full max-w-80"
      direction="ltr"
    >
      <g
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="16" cy="32" r="4" />
        <circle cx="16" cy="116" r="4" />
        <path d="M20 32H53M107 32H250V51M250 97V116H20M155 32V51M155 97V116" />
        <rect x="53" y="22" width="54" height="20" />
        <rect x="145" y="51" width="20" height="46" />
        <rect x="240" y="51" width="20" height="46" />
        <circle cx="155" cy="32" r="2" fill="currentColor" />
        <circle cx="155" cy="116" r="2" fill="currentColor" />
      </g>
      <g fill="currentColor" fontSize="16" fontWeight="600" textAnchor="middle">
        <text x="80" y="68">
          R1
        </text>
        <text x="188" y="80">
          R2
        </text>
        <text x="278" y="80">
          Z
        </text>
      </g>
    </svg>
  )
}
export default function SpeakerLPadCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [values, setValues] = useState(example)
  const [mode, setMode] = useState<Mode>("design")
  const { result, errors } = calculate(values, mode, lang)
  const design = mode === "design"
  const fields: Field[] = design
    ? ["load", "loss", "power"]
    : ["load", "power", "series", "shunt"]
  const outputs = design
    ? (["series", "shunt", "input"] as const)
    : (["loss", "input"] as const)
  const fmt = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 4,
    useGrouping: false,
  })
  const format = (v: number | undefined, unit: string) =>
    v === undefined ? "—" : fmt.format(v) + " " + unit
  function label(k: Field | "input" | "driver") {
    return k === "series" || k === "shunt" || k === "driver"
      ? m[k] + " (" + symbols[k] + ")"
      : m[k]
  }
  const heat = ["series", "shunt", "driver"] as const
  function copyLine(k: Parameters<typeof label>[0], value: string) {
    return label(k) + " · \u2066" + value + "\u2069"
  }
  const copy = result
    ? [
        m[mode],
        ...fields.map((k) =>
          copyLine(
            k,
            values[k].trim().replace(/\p{Bidi_Control}/gu, "") + " " + units[k]
          )
        ),
        ...outputs.map((k) => copyLine(k, format(result[k], units[k]))),
        m.heat,
        ...heat.map((k) => copyLine(k, format(result.heat[k], "W"))),
        m.note,
      ].join("\n")
    : ""
  function row(k: Parameters<typeof label>[0], value: string) {
    return (
      <div
        key={k}
        className="flex flex-wrap items-center justify-between gap-2 border-t py-2.5"
      >
        <dt className="text-sm">{label(k)}</dt>
        <dd dir="ltr" className="text-xl font-semibold tabular-nums">
          {value}
        </dd>
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
        {(["design", "check"] as const).map((k) => (
          <Button
            key={k}
            variant={mode === k ? "default" : "ghost"}
            aria-pressed={mode === k}
            className={action}
            onClick={() => setMode(k)}
          >
            {m[k]}
          </Button>
        ))}
      </div>
      <div
        className={
          "grid min-w-0 grid-cols-2 gap-3 " +
          (design ? "sm:grid-cols-3" : "sm:grid-cols-4")
        }
      >
        {fields.map((k) => (
          <div
            key={k}
            className={
              "row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5 " +
              (design && k === "power" ? "col-span-2 sm:col-span-1" : "")
            }
          >
            <label htmlFor={id + k} className="text-sm font-medium">
              {label(k)} <bdi dir="ltr">({units[k]})</bdi>
            </label>
            <Input
              id={id + k}
              dir="ltr"
              autoComplete="off"
              inputMode="decimal"
              className="h-11 md:text-base"
              aria-invalid={!!errors[k]}
              aria-describedby={errors[k] ? id + k + "error" : undefined}
              value={values[k]}
              onChange={(e) => setValues({ ...values, [k]: e.target.value })}
            />
            {errors[k] && (
              <p
                role="alert"
                id={id + k + "error"}
                className="text-sm text-destructive"
              >
                {m[errors[k]]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div aria-live="polite" className="grid min-w-0 gap-4 sm:grid-cols-2">
        <section className="grid min-w-0 content-start gap-2 rounded-xl border bg-muted/30 p-4">
          <h2 className="font-medium">{m.circuit}</h2>
          <Circuit />
          <dl>{outputs.map((k) => row(k, format(result?.[k], units[k])))}</dl>
        </section>
        <section className="grid min-w-0 content-start gap-3 rounded-xl border bg-muted/30 p-4">
          <h2 className="font-medium">{m.heat}</h2>
          <dl>{heat.map((k) => row(k, format(result?.heat[k], "W")))}</dl>
          <p className="text-sm text-muted-foreground">
            {result ? m.note : m.empty}
          </p>
        </section>
      </div>
      <div className="flex flex-wrap gap-3">
        <ToolCopyButton
          key={copy}
          variant="default"
          className={action}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <Button
          variant="outline"
          className={action}
          onClick={() => {
            setValues(example)
            setMode("design")
          }}
        >
          {m.reset}
        </Button>
      </div>
    </fieldset>
  )
}
