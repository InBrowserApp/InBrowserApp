import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert, tests, units, type Reading, type Test } from "./core/convert"
import type english from "./messages/en.json"

export type Messages = typeof english
type Panel = Partial<Record<Test, Reading>>

const example: Panel = {
  total: { source: "mg/dL", raw: "200" },
  ldl: { source: "mg/dL", raw: "120" },
  hdl: { source: "mg/dL", raw: "50" },
  tg: { source: "mg/dL", raw: "150" },
}

export default function CholesterolConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [panel, setPanel] = useState<Panel>({})
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const rows = tests.map((test) => {
    const reading = panel[test]
    const result = reading && convert(test, reading, lang)
    return { test, reading, result } as const
  })
  const empty = rows.every(({ result }) => result === undefined)
  const invalid = rows.some(({ result }) => result === "invalid")
  function measurement(value: string, unit: string) {
    const text = value.trim() + " " + unit
    return lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  }
  const copy = rows
    .flatMap(({ test, result }) =>
      result && result !== "invalid"
        ? [
            m[test] +
              " · " +
              units.map((u) => measurement(result[u], u)).join(" · "),
          ]
        : []
    )
    .join("\n")

  function replace() {
    setPanel(empty ? example : {})
    first.current?.focus()
    if (empty) queueMicrotask(() => first.current?.select())
  }

  return (
    <fieldset
      data-tool="cholesterol-converter"
      disabled={!ready}
      className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 wrap-anywhere sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={replace}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      {rows.map(({ test, reading, result }) => (
        <div
          key={test}
          className="grid min-w-0 grid-cols-2 items-end gap-x-3 gap-y-2 border-t pt-3 sm:grid-cols-[1.3fr_1fr_1fr]"
        >
          <span className="col-span-2 font-medium sm:col-span-1 sm:pb-2">
            {m[test]}
          </span>
          {units.map((unit) => {
            const active = unit === reading?.source
            const bad = active && result === "invalid"
            const value = active
              ? reading.raw
              : result && result !== "invalid"
                ? result[unit]
                : ""
            return (
              <label
                key={unit}
                className="grid min-w-0 gap-1 text-sm text-muted-foreground"
              >
                <bdi
                  dir="ltr"
                  className={
                    active && reading.raw.trim()
                      ? "font-semibold text-foreground"
                      : undefined
                  }
                >
                  {unit}
                </bdi>
                <Input
                  ref={test === "total" && unit === "mg/dL" ? first : undefined}
                  aria-label={m[test] + " · " + unit}
                  aria-invalid={bad}
                  aria-describedby={bad ? id + test : undefined}
                  dir="ltr"
                  autoComplete="off"
                  inputMode="decimal"
                  className="h-11 text-foreground tabular-nums md:text-base"
                  value={value}
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) =>
                    setPanel({
                      ...(panel === example ? {} : panel),
                      [test]: {
                        source: unit,
                        raw: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                      },
                    })
                  }
                />
              </label>
            )
          })}
          <span className="sr-only" role="status">
            {result &&
              result !== "invalid" &&
              units.map((unit) =>
                unit === reading?.source
                  ? null
                  : measurement(result[unit], unit)
              )}
          </span>
          {result === "invalid" && (
            <p
              id={id + test}
              role="alert"
              className="col-span-full text-sm text-destructive"
            >
              {m.error}
            </p>
          )}
        </div>
      ))}
      <p className="text-sm text-muted-foreground">{m.note}</p>
      <ToolCopyButton
        className="h-auto min-h-11 max-w-full whitespace-normal sm:justify-self-start"
        variant="default"
        disabled={!copy || invalid}
        key={copy}
        value={copy}
        copyLabel={m.copy}
        copiedLabel={m.copied}
        failedLabel={m.copyFailed}
      />
    </fieldset>
  )
}
