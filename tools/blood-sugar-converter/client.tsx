import { useEffect, useId, useRef, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert, units, type Unit } from "./core/convert"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function BloodSugarConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [{ source, value }, setReading] = useState<{
    source: Unit
    value: string
  }>({ source: units[0], value: "" })
  const [focused, setFocused] = useState<Unit>()
  const first = useRef<HTMLInputElement>(null)
  const error = useId()
  const result = convert(value, source, lang)
  const results = Array.isArray(result) ? result : undefined
  const empty = result === undefined
  const incomplete =
    focused === source &&
    /^[0٠०๐０]?(?:[.,٫，．][0٠०๐０]?)?$/u.test(value.trim())
  let errorMessage = ""
  if (!incomplete && result === "format") {
    errorMessage = m.formatError.replace(
      "{example}",
      (99 / source.factor).toLocaleString(lang)
    )
  }
  if (!incomplete && result === "range") {
    errorMessage = m.error
      .replace("{min}", source.min.toLocaleString(lang))
      .replace("{max}", source.max.toLocaleString(lang, { useGrouping: false }))
      .replace("{unit}", source.symbol)
  }
  const copy =
    results?.map((v, i) => v + " " + units[i]!.symbol).join(" · ") ?? ""
  return (
    <fieldset
      data-tool="blood-sugar-converter"
      disabled={!ready}
      className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 wrap-anywhere sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => {
            setReading({
              source: units[0],
              value: empty ? (90).toLocaleString(lang) : "",
            })
            first.current?.focus()
            if (empty) queueMicrotask(() => first.current?.select())
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {units.map((unit, i) => {
          const active = unit === source
          const invalid = active && !!errorMessage
          return (
            <div className="grid min-w-0 content-start gap-2" key={unit.symbol}>
              <label className="grid gap-2 font-medium">
                <bdi dir="ltr">{unit.symbol}</bdi>
                <Input
                  dir="ltr"
                  ref={i === 0 ? first : undefined}
                  autoComplete="off"
                  inputMode="decimal"
                  spellCheck={false}
                  className="h-12 text-lg tabular-nums md:text-lg"
                  onFocus={(e) => {
                    setFocused(unit)
                    e.currentTarget.select()
                  }}
                  onBlur={() => setFocused(undefined)}
                  value={active ? value : (results?.[i] ?? "")}
                  onInput={(e) =>
                    setReading({
                      source: unit,
                      value: e.currentTarget.value.replace(
                        /\p{Bidi_Control}/gu,
                        ""
                      ),
                    })
                  }
                  aria-invalid={invalid}
                  aria-describedby={invalid ? error : undefined}
                />
              </label>
              {invalid && (
                <p role="alert" id={error} className="text-sm text-destructive">
                  {errorMessage}
                </p>
              )}
            </div>
          )
        })}
      </div>
      <span className="sr-only" role="status" dir="ltr">
        {copy}
      </span>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <p className="text-sm text-muted-foreground">{m.note}</p>
        <ToolCopyButton
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
          variant="default"
          className="h-auto min-h-10 whitespace-normal"
        />
      </div>
    </fieldset>
  )
}
