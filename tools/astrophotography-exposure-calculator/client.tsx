/// <reference lib="es2023.intl" />
import { useState, useEffect, useRef, useId } from "react"
import Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Values, type Method } from "./core/exposure"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const pair = "grid grid-cols-2 gap-x-3 gap-y-1.5"
const units = {
  focal: "mm",
  aperture: "",
  width: "mm",
  pixels: "px",
  pitch: "µm",
}
const blank = { focal: "", aperture: "", width: "", pixels: "", pitch: "" }
export default function AstrophotographyExposureCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const local = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const sample = {
    focal: "20",
    aperture: local(2.8),
    width: "36",
    pixels: "6000",
    pitch: "6",
  }
  const [values, setValues] = useState(sample)
  const [method, setMethod] = useState<Method>("sensor")
  const { errors, result } = calculate(values, method, lang)
  const empty = ![
    values.focal,
    values.aperture,
    ...(method === "sensor" ? [values.width, values.pixels] : [values.pitch]),
  ].some((v) => v.trim())
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 5 })
    .format
  // Never round the estimate up to a shutter setting that exceeds the limit.
  const time = result?.time.toSignificantDigits(5, Decimal.ROUND_DOWN)
  function display(n: Decimal) {
    return format(n.toFixed() as `${number}`)
  }
  function field(key: keyof Values) {
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid">
        <label className="self-end text-sm font-medium" htmlFor={id + key}>
          {m[key]}
          {units[key] && (
            <>
              {" "}
              <bdi dir="ltr">({units[key]})</bdi>
            </>
          )}
        </label>
        <Input
          id={id + key}
          ref={key === "focal" ? first : undefined}
          dir="ltr"
          inputMode={key === "pixels" ? "numeric" : "decimal"}
          className="h-11 tabular-nums md:text-base"
          autoComplete="off"
          value={values[key]}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? id + key + "err"
              : key === "pixels" || key === "width"
                ? id + "hint"
                : undefined
          }
        />
        {error && (
          <p
            className="text-sm text-destructive"
            id={id + key + "err"}
            role="alert"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.camera}</h2>
          <Button
            className="h-auto min-h-10 whitespace-normal"
            variant="outline"
            onClick={() => {
              setValues(empty ? sample : blank)
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className={pair}>
          {field("focal")}
          {field("aperture")}
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">{m.method}</legend>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
            {(["sensor", "direct"] as const).map((key) => (
              <Button
                key={key}
                variant={key === method ? "outline" : "ghost"}
                className="h-auto min-h-10 min-w-0 px-2 whitespace-normal"
                aria-pressed={method === key}
                onClick={() => setMethod(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </fieldset>
        {method === "sensor" ? (
          <>
            <div className={pair}>
              {field("width")}
              {field("pixels")}
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  [m.full, 36],
                  ["APS-C", 23.5],
                  ["Canon APS-C", 22.3],
                  ["Micro 4/3", 17.3],
                ] as const
              ).map(([name, width]) => (
                <Button
                  key={width}
                  size="sm"
                  variant="outline"
                  className="h-auto min-h-9 whitespace-normal"
                  onClick={() => setValues({ ...values, width: local(width) })}
                >
                  {name}
                </Button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground" id={id + "hint"}>
              {m.hint}
            </p>
          </>
        ) : (
          <div className="grid gap-1.5">{field("pitch")}</div>
        )}
      </fieldset>
      <section className={panel}>
        <div className="grid gap-4" aria-live="polite" aria-atomic="true">
          <h2 className="font-semibold">{m.estimate}</h2>
          <strong className="text-4xl font-semibold tabular-nums">
            <bdi dir="ltr">{time ? display(time) + " s" : "—"}</bdi>
          </strong>
          <div className={bar + " border-t pt-3"}>
            <span className="text-sm">{m.setting}</span>
            <strong>
              {!result ? (
                "—"
              ) : result.settingSeconds ? (
                <bdi dir="ltr">{local(result.settingSeconds)} s</bdi>
              ) : result.reciprocal ? (
                <bdi dir="ltr">1/{result.reciprocal} s</bdi>
              ) : (
                m.faster
              )}
            </strong>
          </div>
          <div className={bar}>
            <span className="text-sm">{m.pitch}</span>
            <bdi dir="ltr">{result ? display(result.pitch) + " µm" : "—"}</bdi>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
