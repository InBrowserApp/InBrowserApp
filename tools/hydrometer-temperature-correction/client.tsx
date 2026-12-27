import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, type Unit, type Readings } from "./core/correction"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "min-h-10 h-auto whitespace-normal max-w-full"
const calibrations = [
  { text: "20", unit: "°C" },
  { text: "60", unit: "°F" },
  { text: "15", unit: "°C" },
] as const

export default function HydrometerTemperatureCorrection({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
    useGrouping: false,
  }).format
  const example: Readings = {
    gravity: (1.05).toLocaleString(lang, { minimumFractionDigits: 3 }),
    sample: { text: "30", unit: "°C" },
    calibration: calibrations[0],
  }
  const [input, set] = useState(example)
  const [unit, setUnit] = useState<Unit>("°C")
  const state = calculate(input, unit, lang)
  const { result } = state
  const temperatureError = m.tempError
    .replace("{min}", unit === "°C" ? "0 °C" : "32 °F")
    .replace("{max}", unit === "°C" ? "40 °C" : "104 °F")
  function field(key: keyof Readings) {
    const sg = key === "gravity"
    const error = sg ? state.error : state[key].error
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
          {!sg && (
            <>
              {" "}
              <bdi dir="ltr">({unit})</bdi>
            </>
          )}
        </label>
        <Input
          name={key}
          id={id + key}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 min-w-0 tabular-nums md:text-base"
          value={sg ? input.gravity : state[key].text}
          onFocus={(event) => event.currentTarget.select()}
          onChange={(event) => {
            const text = event.target.value
            set({ ...input, [key]: sg ? text : { text, unit } })
          }}
          aria-invalid={error}
          aria-describedby={error || sg ? id + key + "help" : undefined}
        />
        {error ? (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "help"}
          >
            {sg ? m.gravityError : temperatureError}
          </p>
        ) : (
          sg && (
            <p className="text-sm text-muted-foreground" id={id + key + "help"}>
              {m.hint}
            </p>
          )
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.readings}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              set(example)
              setUnit("°C")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        {field("gravity")}
        <div
          role="group"
          aria-label={m.unit}
          className="grid grid-cols-2 gap-2"
        >
          {(["°C", "°F"] as const).map((value) => (
            <Button
              key={value}
              variant={unit === value ? "default" : "outline"}
              aria-pressed={unit === value}
              dir="ltr"
              className="min-h-10"
              onClick={() => setUnit(value)}
            >
              {value}
            </Button>
          ))}
        </div>
        {field("sample")}
        {field("calibration")}
        <div
          role="group"
          aria-label={m.presets}
          className="flex flex-wrap gap-2"
        >
          {calibrations.map((preset) => (
            <Button
              size="sm"
              key={preset.text}
              variant="outline"
              className="min-h-10"
              dir="ltr"
              onClick={() => set({ ...input, calibration: preset })}
            >
              {preset.text} {preset.unit}
            </Button>
          ))}
        </div>
      </fieldset>
      <section className={panel + " lg:grid-rows-[auto_1fr_auto]"}>
        <div className={bar}>
          <h2 className="font-medium">{m.result}</h2>
          {result && (
            <ToolCopyButton
              key={result.sg}
              disabled={!ready}
              value={format(result.sg)}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className={action}
            />
          )}
        </div>
        <div
          role="status"
          className="grid min-h-44 place-content-center gap-4 rounded-lg bg-muted/50 p-4 text-center tabular-nums"
        >
          {result ? (
            <>
              <strong dir="ltr" className="text-4xl font-semibold sm:text-5xl">
                {format(result.sg)}
              </strong>
              <div className="grid gap-1">
                <span className="text-sm text-muted-foreground">
                  {m.change}
                </span>
                <span dir="ltr" className="text-lg font-medium">
                  {result.change > 0 ? "+" : ""}
                  {format(result.change)}
                </span>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {state.error || state.sample.error || state.calibration.error
                ? "—"
                : m.empty}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
