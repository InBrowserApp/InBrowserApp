import { useId, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  example,
  initialUnits,
  targets,
  units,
  format,
  type Unit,
  type Target,
  type Inputs,
} from "./core/roll"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-md border bg-background px-2 text-base dark:scheme-dark"
const fields = ["outer", "core", "thickness", "length"] as const

function Diagram({ ratio }: { ratio: number }) {
  const radius = 70 * ratio
  return (
    <svg
      direction="ltr"
      viewBox="-120 -88 240 176"
      className="h-44 w-full rounded-lg bg-muted/40"
      aria-hidden="true"
    >
      <circle
        r="70"
        className="fill-blue-500/15 stroke-blue-600 dark:stroke-blue-400"
        strokeWidth="2"
      />
      <circle
        r={radius}
        stroke="currentColor"
        className="fill-card"
        strokeWidth="1.5"
      />
      <path
        d="M-70 0H70 M-70 -5v10 M70 -5v10"
        className="stroke-blue-600 dark:stroke-blue-400"
        strokeWidth="1.5"
      />
      <text
        x="79"
        y="5"
        fontSize="16"
        className="fill-blue-600 font-semibold dark:fill-blue-400"
      >
        D
      </text>
      {radius > 0 && (
        <>
          <path
            d={`M0 ${-radius}H-90 M0 ${radius}H-90`}
            stroke="currentColor"
            opacity=".5"
            strokeDasharray="3 3"
          />
          <path
            d={`M-86 ${-radius}V${radius} M-90 ${-radius}h8 M-90 ${radius}h8`}
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <text
            x="-105"
            y="5"
            fontSize="16"
            className="fill-current font-semibold"
          >
            d
          </text>
        </>
      )}
    </svg>
  )
}

export default function RollLengthCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Target>("length")
  const [input, setInput] = useState<Inputs>(example)
  const [selected, setSelected] = useState(initialUnits)
  const { display, errors, result } = calculate(input, target, selected, lang)
  const rows = result
    ? units[target].map(
        (unit) => format(result[target], unit, lang) + " " + unit
      )
    : []
  const build = result
    ? format(result.build, selected.core, lang) + " " + selected.core
    : ""
  const copy =
    m[target] + " · " + rows.join(" / ") + "\n" + m.build + " · " + build
  function changeTarget(next: Target) {
    if (result) setInput({ ...input, [target]: result[target] })
    setTarget(next)
  }
  function reset(clear: boolean) {
    const values: Inputs = { ...example }
    if (clear)
      for (const key of fields) values[key] = { ...example[key], text: "" }
    setInput(values)
    setSelected(initialUnits)
  }
  return (
    <div className="grid items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid gap-2">
          <Label htmlFor={id + "solve"}>{m.solve}</Label>
          <select
            className={select}
            id={id + "solve"}
            value={target}
            onChange={(e) => changeTarget(e.target.value as Target)}
          >
            {targets.map((key) => (
              <option key={key} value={key}>
                {m[key]}
              </option>
            ))}
          </select>
        </div>
        {fields
          .filter((k) => k !== target)
          .map((key) => {
            const error = errors[key]
            const label =
              m[key] + (key === "outer" ? " (D)" : key === "core" ? " (d)" : "")
            return (
              <div className="grid min-w-0 gap-1.5" key={key}>
                <Label htmlFor={id + key}>{label}</Label>
                <div className="flex min-w-0 gap-2">
                  <Input
                    name={key}
                    id={id + key}
                    autoComplete="off"
                    inputMode="decimal"
                    dir="ltr"
                    value={display[key]}
                    className="h-11 min-w-0 tabular-nums md:text-base"
                    aria-invalid={!!error}
                    aria-describedby={
                      error
                        ? id + key + "error"
                        : key === "core"
                          ? id + "hint"
                          : undefined
                    }
                    onChange={(e) =>
                      setInput({
                        ...input,
                        [key]: { text: e.target.value, unit: selected[key] },
                      })
                    }
                  />
                  <select
                    className={select + " w-20 shrink-0"}
                    dir="ltr"
                    name={key + "Unit"}
                    aria-label={m.unit + " · " + label}
                    value={selected[key]}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        [key]: e.target.value as Unit,
                      })
                    }
                  >
                    {units[key].map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                </div>
                {key === "core" && (
                  <p id={id + "hint"} className="text-sm text-muted-foreground">
                    {m.hint}
                  </p>
                )}
                {error && (
                  <p
                    className="text-sm text-destructive"
                    role="alert"
                    id={id + key + "error"}
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        <div className="flex flex-wrap gap-2">
          <Button
            className={button}
            variant="outline"
            onClick={() => reset(false)}
          >
            {m.example}
          </Button>
          <Button
            className={button}
            variant="ghost"
            onClick={() => reset(true)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className={panel}>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          {result && result.outer.gt(0) && (
            <Diagram ratio={result.core.div(result.outer).toNumber()} />
          )}
          <div className="order-first grid gap-1 md:order-none">
            <span className="text-sm text-muted-foreground">
              {m[target]}
              {target === "outer" && " (D)"}
            </span>
            <bdi dir="ltr" className="text-2xl font-semibold">
              {rows[0] ?? "—"}
            </bdi>
            <div className="flex flex-wrap gap-x-4 text-sm text-muted-foreground">
              {rows.slice(1).map((row) => (
                <bdi key={row} dir="ltr">
                  {row}
                </bdi>
              ))}
            </div>
          </div>
          {result && (
            <div className="flex flex-wrap justify-between gap-x-2 border-t pt-3 text-sm">
              <span className="text-muted-foreground">{m.build}</span>
              <bdi dir="ltr" className="font-medium">
                {build}
              </bdi>
            </div>
          )}
        </div>
        {result && (
          <ToolCopyButton
            key={copy}
            className={button}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
