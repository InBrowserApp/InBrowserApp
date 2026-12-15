import { useCallback, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Field } from "./core/grade"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = { current: "85", target: "90", weight: "40" }
const blank = { current: "", target: "", weight: "" }

export default function FinalGradeCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const form = useRef<HTMLDivElement>(null)
  const [input, setInput] = useState(example)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    form.current = node
    if (!node) return
    const inputs = Array.from(node.querySelectorAll("input"))
    if (inputs.every((field) => field.value === field.defaultValue)) return
    const initial = { ...example }
    for (const field of inputs) initial[field.name as Field] = field.value
    setInput(initial)
  }, [])
  const empty = fields.every((key) => !input[key].trim())
  const { errors, result } = calculate(input, lang)
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div
        ref={hydrate}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        {fields.map((key) => {
          const error = errors[key]
          return (
            <div key={key} className="grid min-w-0 gap-2">
              <Label htmlFor={id + key} className="leading-snug">
                {m[key]} (%)
              </Label>
              <Input
                id={id + key}
                name={key}
                dir="ltr"
                value={input[key]}
                inputMode="decimal"
                autoComplete="off"
                className="h-11 tabular-nums md:text-base"
                onChange={(event) =>
                  setInput({ ...input, [key]: event.currentTarget.value })
                }
                aria-invalid={!!error || undefined}
                aria-describedby={error ? id + key + "-error" : undefined}
              />
              {error && (
                <p
                  role="alert"
                  id={id + key + "-error"}
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="min-h-9 justify-self-start"
          onClick={() => {
            setInput(empty ? example : blank)
            form.current?.querySelector("input")?.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div
        role="status"
        className="grid min-w-0 content-center gap-4 rounded-xl border bg-muted/40 p-4 tabular-nums sm:p-5"
      >
        <span className="font-medium">{m.required}</span>
        <span className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {result ? (result.required ?? m.unreachable) : "—"}
        </span>
        {result?.met && <p className="text-sm">{m.met}</p>}
        {result?.required === null && <p className="text-sm">{m.shortfall}</p>}
        {(["zero", "full"] as const).map((key) => (
          <div
            key={key}
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-4"
          >
            <span className="min-w-32 flex-1 text-sm text-muted-foreground">
              {m[key]}
            </span>
            <bdi className="text-xl font-medium">{result?.[key] ?? "—"}</bdi>
          </div>
        ))}
      </div>
    </div>
  )
}
