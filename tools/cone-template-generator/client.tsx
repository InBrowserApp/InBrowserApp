import { useId, useState, useEffect } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  convert,
  fields,
  defaults,
  scales,
  type Unit,
} from "./core/pattern"
import { Preview } from "./preview"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function ConeTemplateGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [values, setValues] = useState(defaults)
  const [unit, setUnit] = useState<Unit>("mm")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, large, pattern } = calculate(values, unit, lang)
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.dimensions}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setValues(defaults)
              setUnit("mm")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div role="group" aria-label={m.unit} className="flex gap-2">
          {(Object.keys(scales) as Unit[]).map((u) => (
            <Button
              key={u}
              className="flex-1"
              variant={u === unit ? "default" : "outline"}
              aria-pressed={u === unit}
              onClick={() => {
                if (u === unit) return
                setValues(convert(values, unit, u, lang))
                setUnit(u)
              }}
            >
              {u}
            </Button>
          ))}
        </div>
        {fields.map((key) => {
          const error = errors[key]
          return (
            <div key={key} className="grid min-w-0 gap-1.5">
              <label htmlFor={id + key} className="text-sm font-medium">
                {m[key]}
              </label>
              <div className="relative">
                <Input
                  id={id + key}
                  className="h-11 pr-12 md:text-base"
                  dir="ltr"
                  inputMode="decimal"
                  value={values[key]}
                  onChange={(e) =>
                    setValues({ ...values, [key]: e.target.value })
                  }
                  placeholder="0"
                  aria-invalid={!!error}
                  aria-describedby={error ? id + key + "err" : undefined}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
                  {unit}
                </span>
              </div>
              {error && (
                <p
                  className="text-sm text-destructive"
                  role="alert"
                  id={id + key + "err"}
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        {large && (
          <p role="alert" className="text-sm text-destructive">
            {m.large}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      {pattern && <Preview m={m} lang={lang} unit={unit} pattern={pattern} />}
    </fieldset>
  )
}
