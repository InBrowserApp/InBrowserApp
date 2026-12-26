import { useState, useId, useEffect, useRef } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { units, convert, type Unit } from "./core/hardness"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function WaterHardnessConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const example = (150).toLocaleString(lang)
  const [source, setSource] = useState<Unit>(units[0])
  const [value, setValue] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const error = useId()
  const results = convert(value, source, lang)
  const empty = results === undefined
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => {
            setSource(units[0])
            setValue(empty ? example : "")
            first.current?.focus()
            if (empty) queueMicrotask(() => first.current?.select())
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-x-6">
        {units.map((unit, i) => {
          const [key, symbol] = unit
          const active = source === unit
          const invalid = active && results === null
          return (
            <div
              key={key}
              className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
            >
              <label className="contents">
                <span className="self-end text-sm font-medium">{m[key]}</span>
                <span className="relative" dir="ltr">
                  <Input
                    ref={i === 0 ? first : undefined}
                    className="h-11 pe-28 tabular-nums"
                    inputMode="decimal"
                    autoComplete="off"
                    value={active ? value : (results?.[i] ?? "")}
                    onFocus={(e) => e.currentTarget.select()}
                    onChange={(e) => {
                      setSource(unit)
                      setValue(e.target.value)
                    }}
                    aria-invalid={invalid}
                    aria-describedby={invalid ? error : undefined}
                  />
                  <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    {symbol}
                  </span>
                </span>
              </label>
              {invalid && (
                <p id={error} role="alert" className="text-sm text-destructive">
                  {m.invalid}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
