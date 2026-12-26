import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  families,
  ohms,
  units,
  type Family,
  type Unit,
} from "./resistors"
import type english from "./messages/en.json"

export type Messages = typeof english

const paths = {
  single: "M0 16h23m0 -5h26v10H23z M49 16h23",
  series: "M0 16h8m0 -5h21v10H8z M29 16h14m0 -5h21v10H43z M64 16h8",
  parallel:
    "M0 16h13M13 7v18m46 0V7M59 16h13 M13 7h10m0 -5h26v10H23z M49 7h10 M13 25h10m0 -5h26v10H23z M49 25h10",
}
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 rounded-md border border-input bg-background px-3 text-base focus-visible:outline-ring"

export default function ResistorCombinationCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState("250")
  const [unit, setUnit] = useState<Unit>("Ω")
  const [family, setFamily] = useState<Family>(24)
  const result = calculate(text, unit, family, lang)
  const invalid = result === "invalid"
  const rows =
    result && !invalid
      ? result.map(({ mode, a, b, resistance, error }) => {
          const first = ohms(a, lang)
          const expression = b
            ? first +
              (mode === "series" ? " + " : " ∥ ") +
              ohms(b, lang) +
              " → " +
              ohms(resistance, lang)
            : first
          const percent = error.toLocaleString(lang, {
            style: "percent",
            signDisplay: "exceptZero",
            maximumSignificantDigits: 4,
          })
          return { mode, expression, percent }
        })
      : []
  const line = (label: string, value: string) =>
    label + " · \u2066" + value + "\u2069"
  const copy = [
    line(m.target, text.trim() + " " + unit + " · E" + family),
    ...rows.map(({ mode, expression, percent }) =>
      line(m[mode], expression + " (" + percent + ")")
    ),
  ].join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <Label htmlFor={id}>{m.target}</Label>
            <Button
              size="sm"
              variant="ghost"
              className={action}
              onClick={() => {
                if (text) setText("")
                else {
                  setText("250")
                  setUnit("Ω")
                }
                input.current?.focus()
              }}
            >
              {text ? m.clear : m.example}
            </Button>
          </div>
          <div className="flex gap-2" dir="ltr">
            <Input
              id={id}
              ref={input}
              className="h-11 min-w-0 tabular-nums md:text-base"
              inputMode="decimal"
              autoComplete="off"
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-invalid={invalid}
              aria-describedby={id + "hint"}
            />
            <select
              className={select}
              value={unit}
              aria-label={m.unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              {Object.keys(units).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>
          <p
            id={id + "hint"}
            aria-live="polite"
            className={
              invalid
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {invalid ? m.invalid : m.range}
          </p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "family"}>{m.family}</Label>
          <select
            className={select}
            id={id + "family"}
            value={family}
            onChange={(e) => setFamily(Number(e.target.value) as Family)}
          >
            {families.map((f) => (
              <option key={f} value={f}>
                E{f}
              </option>
            ))}
          </select>
        </div>
      </fieldset>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.matches}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !rows.length}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite">
          {rows.length ? (
            <dl className="grid gap-3 tabular-nums">
              {rows.map(({ mode, expression, percent }) => (
                <div key={mode} className="grid gap-1 border-t pt-3">
                  <dt className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <svg
                      viewBox="0 0 72 32"
                      width="54"
                      height="24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d={paths[mode]} />
                    </svg>
                    {m[mode]}
                  </dt>
                  <dd className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                    <bdi dir="ltr" className="font-semibold">
                      {expression}
                    </bdi>
                    <span className="text-sm">
                      {m.error} <bdi dir="ltr">{percent}</bdi>
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {!!rows.length && (
          <p className="text-sm text-muted-foreground">{m.note}</p>
        )}
      </section>
    </div>
  )
}
