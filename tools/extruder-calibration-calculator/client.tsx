/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import type { Decimal } from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  type Firmware,
  type Inputs,
  type Method,
} from "./core/calibration"
import type en from "./messages/en.json"

export type Messages = typeof en
const blank: Inputs = {
  marlin: "",
  klipper: "",
  requested: "",
  before: "",
  after: "",
  actual: "",
}
const panel = "grid min-w-0 grid-cols-1 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 min-w-0 whitespace-normal"

export default function ExtruderCalibrationCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [firmware, setFirmware] = useState<Firmware>("marlin")
  const [method, setMethod] = useState<Method>("marks")
  const [values, setValues] = useState(blank)
  const { errors, result, small } = calculate(values, firmware, method, lang)
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 6,
  }).format
  const local = (v: Decimal) => format(v.toFixed() as `${number}`)
  const example = {
    marlin: format(93),
    klipper: format(22.68),
    requested: format(100),
    before: format(120),
    after: format(24),
    actual: format(96),
  }
  const steps = firmware === "marlin"

  function field(key: keyof Inputs) {
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label htmlFor={id + key} className="self-end text-sm font-medium">
          {m[key]}
          {key !== "marlin" && (
            <bdi dir="ltr" className="mx-1 font-normal text-muted-foreground">
              (mm)
            </bdi>
          )}
        </label>
        <Input
          required
          id={id + key}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 md:text-base"
          value={values[key]}
          placeholder={example[key]}
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "Error" : undefined}
        />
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

  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div
          role="group"
          aria-label={m.firmware}
          className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
        >
          {(["marlin", "klipper"] as const).map((key) => (
            <Button
              key={key}
              className={action}
              variant={firmware === key ? "default" : "ghost"}
              aria-pressed={firmware === key}
              onClick={() => setFirmware(key)}
            >
              {key === "marlin" ? "Marlin" : "Klipper"}
            </Button>
          ))}
        </div>
        {field(firmware)}
        {field("requested")}
        <div className="grid min-w-0 gap-1.5">
          <label htmlFor={id + "method"} className="text-sm font-medium">
            {m.method}
          </label>
          <select
            id={id + "method"}
            value={method}
            onChange={(e) => setMethod(e.target.value as Method)}
            className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
          >
            <option value="marks">{m.marks}</option>
            <option value="direct">{m.direct}</option>
          </select>
        </div>
        {method === "marks" ? (
          <div className="grid min-w-0 gap-x-3 gap-y-1.5 sm:grid-cols-2">
            {field("before")}
            {field("after")}
            <p className="text-sm text-muted-foreground sm:col-span-2">
              {m.hint}
            </p>
          </div>
        ) : (
          field("actual")
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setValues(example)}
          >
            <BookOpen aria-hidden />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="outline"
            disabled={!Object.values(values).some(Boolean)}
            onClick={() => setValues(blank)}
          >
            <Eraser aria-hidden />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className={panel + " bg-muted/30"}>
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium">
            {steps ? m.newSteps : m.newDistance}
          </span>
          {result && (
            <ToolCopyButton
              key={result.setting}
              value={result.setting}
              size="icon-sm"
              className="size-11 sm:size-9"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {result ? (
            <>
              <strong className="text-3xl font-semibold">
                <bdi dir="ltr">{result.setting}</bdi>
              </strong>
              <dl className="grid gap-3">
                <div className="flex flex-wrap justify-between gap-2 border-t pt-3">
                  <dt>{m.actual}</dt>
                  <dd>
                    <bdi dir="ltr">{local(result.actual)} mm</bdi>
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2 border-t pt-3">
                  <dt>{m.difference}</dt>
                  <dd>
                    <bdi dir="ltr">
                      {local(result.difference)} mm (
                      {new Intl.NumberFormat(lang, {
                        style: "percent",
                        maximumSignificantDigits: 6,
                        useGrouping: false,
                      }).format(result.relativeError.toNumber())}
                      )
                    </bdi>
                  </dd>
                </div>
              </dl>
              <p className="text-sm text-muted-foreground">{m.retest}</p>
            </>
          ) : (
            <p
              className={
                small
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {small ? m.small : m.empty}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
