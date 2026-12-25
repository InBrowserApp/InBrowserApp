import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Values } from "./core/led"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = { supply: "5", forward: "2", current: "12", count: "1" }
const units = { supply: "V", forward: "V", current: "mA", count: "" }
const readings = ["ideal", "drop", "actual", "power"] as const

function Circuit({ resistor, count }: { resistor: string; count: string }) {
  return (
    <svg
      aria-hidden="true"
      className="mx-auto w-full max-w-sm [direction:ltr]"
      viewBox="0 0 340 110"
    >
      <g
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="text-muted-foreground"
      >
        <path d="M32 52V32H98 M168 32H239 M263 32H310V92H32V70" />
        <path
          className="stroke-sky-700 dark:stroke-sky-400"
          d="M16 52H48 M23 70H41 M56 45h10m-5 -5v10 M56 76h10"
        />
        <path
          className="stroke-foreground"
          d="M98 32h5l5 -10 10 20 10 -20 10 20 10 -20 10 20 5 -10h5"
        />
        <path className="stroke-foreground" d="M239 19V45L263 32Z M263 19V45" />
        <path
          className="stroke-amber-600 dark:stroke-amber-400"
          d="M251 17l11 -11m-6 0h6v6 M265 17l11 -11m-6 0h6v6"
        />
      </g>
      <g textAnchor="middle" className="fill-current text-[15px] font-medium">
        <text x="133" y="65">
          {resistor}
        </text>
        <text x="251" y="65">
          LED × {count}
        </text>
      </g>
    </svg>
  )
}

export default function LedResistorCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState<Values>(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const empty = fields.every((k) => !input[k].trim())
  const { invalid, error, result } = calculate(input, lang)
  const line = (label: string, value: string) =>
    label + " · \u2066" + value + "\u2069"
  const copy = result
    ? [
        ...fields.map((k) =>
          line(m[k], (input[k].trim() + " " + units[k]).trim())
        ),
        line(m.standard, result.standard),
        ...readings.map((k) => line(m[k], result[k])),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        {fields.map((k, i) => (
          <div key={k} className="grid min-w-0 gap-2">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <Label htmlFor={id + k}>{m[k]}</Label>
              {i === 0 && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-auto min-h-11 max-w-full whitespace-normal"
                  onClick={() => {
                    setInput(
                      empty
                        ? example
                        : { supply: "", forward: "", current: "", count: "" }
                    )
                    document.getElementById(id + "supply")?.focus()
                  }}
                >
                  {empty ? <BookOpen /> : <Eraser />}
                  {empty ? m.example : m.clear}
                </Button>
              )}
            </div>
            <div className="relative" dir="ltr">
              <Input
                id={id + k}
                className="h-11 pe-14 tabular-nums md:text-base"
                inputMode={k === "count" ? "numeric" : "decimal"}
                value={input[k]}
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  id +
                  k +
                  "unit" +
                  (invalid.includes(k) ? " " + id + "error" : "")
                }
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              <span
                id={id + k + "unit"}
                className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-sm text-muted-foreground"
              >
                {units[k]}
              </span>
            </div>
          </div>
        ))}
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.scope}</p>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.standard}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        <output
          aria-label={m.standard}
          dir="ltr"
          className="text-3xl font-semibold tabular-nums"
        >
          {result?.standard ?? "—"}
        </output>
        {result && (
          <>
            <Circuit
              resistor={result.standard.length <= 11 ? result.standard : "R"}
              count={input.count.trim().length <= 5 ? input.count.trim() : "N"}
            />
            <dl className="grid gap-3 border-t pt-4 text-sm">
              {readings.map((k) => (
                <div key={k} className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted-foreground">{m[k]}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{result[k]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        )}
        {!result && !error && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
