import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, levels, type Inputs, type Method } from "./stock"
import type english from "./messages/en.json"
export type Messages = typeof english
const empty: Inputs = {
  daily: "",
  lead: "",
  maxDaily: "",
  maxLead: "",
  sdDaily: "",
  sdLead: "",
}
const sample: Inputs = {
  maxDaily: "60",
  maxLead: "12",
  sdDaily: "8",
  sdLead: "",
  daily: "40",
  lead: "9",
}
const action = "h-auto min-h-11 whitespace-normal min-w-0"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function SafetyStockCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [inputs, setInputs] = useState(empty)
  const [method, setMethod] = useState<Method>("peak")
  const [level, setLevel] = useState(1)
  const service = method === "service"
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })
  const demandKey = service ? "sdDaily" : "maxDaily"
  const leadKey = service ? "sdLead" : "maxLead"
  const filled =
    inputs.daily || inputs.lead || inputs[demandKey] || inputs[leadKey]
  const { errors, result } = calculate(inputs, method, level, lang)
  const rows = result
    ? [
        [m.expected, result.expected],
        [service ? m.factor : m.worst, result.detail],
        [m.point, result.point],
      ]
    : []
  const copy = result
    ? [
        [m.method, m[method]],
        ...(service
          ? [[m.target, percent.format(levels[level]![0] / 100)]]
          : []),
        [m.reserve, result.reserve],
        ...rows,
      ]
        .map((row) => row.join(": "))
        .join("\n")
    : ""
  function field(key: keyof Inputs) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label className="block self-end leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          id={id + key}
          className="h-11 md:text-base"
          autoComplete="off"
          required={key !== "sdLead"}
          dir="ltr"
          inputMode="decimal"
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "Error" : id + "hint"}
          value={inputs[key]}
          onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
        />
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "Error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5"
      >
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.method}
          <select
            className={select}
            value={method}
            onChange={(e) => setMethod(e.target.value as Method)}
          >
            <option value="peak">{m.peak}</option>
            <option value="service">{m.service}</option>
          </select>
        </label>
        {field("daily")}
        {field("lead")}
        {field(demandKey)}
        {field(leadKey)}
        {service && (
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.target}
            <select
              className={select}
              value={level}
              onChange={(e) => setLevel(Number(e.target.value))}
            >
              {levels.map(([p], i) => (
                <option value={i} key={p}>
                  {percent.format(p / 100)}
                </option>
              ))}
            </select>
          </label>
        )}
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {service ? m.serviceHint : m.peakHint}
        </p>
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => {
            const next = filled ? empty : sample
            setInputs({
              ...inputs,
              daily: next.daily,
              lead: next.lead,
              [demandKey]: next[demandKey],
              [leadKey]: next[leadKey],
            })
            document.getElementById(id + "daily")?.focus()
          }}
        >
          {filled ? (
            <>
              <Eraser />
              {m.clear}
            </>
          ) : (
            <>
              <BookOpen />
              {m.example}
            </>
          )}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-5">
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-4 tabular-nums"
        >
          <h2 className="font-medium">{m.reserve}</h2>
          {result ? (
            <>
              <strong className="text-3xl">
                <bdi>{result.reserve}</bdi>
              </strong>
              <dl className="grid gap-3 border-t pt-4">
                {rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-medium">
                      <bdi>{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-muted-foreground">{m.rounding}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
