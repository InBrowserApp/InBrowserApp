/// <reference lib="es2023.intl" />
import { useId, useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, sample, type Field } from "./core/gauge"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const pair = "grid grid-cols-2 gap-x-3 gap-y-1.5"

export default function KnittingGaugeCalculator({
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
  const [values, setValues] = useState(sample)
  const empty = Object.values(values).every((value) => !value.trim())
  const { errors, across, down } = calculate(values, lang)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid">
        <label className="self-end text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <Input
          ref={key === "stitches" ? first : undefined}
          id={id + key}
          dir="ltr"
          inputMode={key === "repeat" ? "numeric" : "decimal"}
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={values[key]}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? id + key + "error"
              : key === "repeat"
                ? id + "hint"
                : undefined
          }
        />
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function result(title: string, label: string, data: typeof across) {
    return (
      <div className="grid min-w-0 content-start gap-1">
        <h2 className="font-semibold">{title}</h2>
        <strong className="text-3xl font-semibold tabular-nums">
          {data ? number(data.total as `${number}`) : "—"}
        </strong>
        <p className="text-sm text-muted-foreground">
          {label}{" "}
          <bdi dir="ltr" className="font-medium text-foreground">
            {data
              ? data.size === "0.00"
                ? "< " + number(0.01)
                : number(data.size as `${number}`)
              : "—"}
          </bdi>
        </p>
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="max-w-3xl text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => {
            setValues(
              empty
                ? sample
                : {
                    stitches: "",
                    width: "",
                    rows: "",
                    height: "",
                    goalWidth: "",
                    goalHeight: "",
                    repeat: "",
                  }
            )
            first.current?.focus()
            if (empty) queueMicrotask(() => first.current?.select())
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={panel}>
          <h2 className="font-semibold">{m.swatch}</h2>
          <div className={pair}>
            {field("stitches")}
            {field("width")}
          </div>
          <div className={pair}>
            {field("rows")}
            {field("height")}
          </div>
        </section>
        <section className={panel}>
          <h2 className="font-semibold">{m.target}</h2>
          <div className={pair}>
            {field("goalWidth")}
            {field("goalHeight")}
          </div>
          <div className="grid gap-1.5">
            {field("repeat")}
            <p className="text-sm text-muted-foreground" id={id + "hint"}>
              {m.repeatHint}
            </p>
          </div>
        </section>
      </div>
      <div
        aria-live="polite"
        aria-atomic="true"
        className="grid grid-cols-2 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5"
      >
        {result(m.castOn, m.actualWidth, across)}
        {result(m.rowCount, m.actualHeight, down)}
      </div>
    </fieldset>
  )
}
