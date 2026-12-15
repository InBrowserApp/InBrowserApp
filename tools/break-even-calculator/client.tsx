import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Field } from "./core/sales"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = { fixed: "1000", price: "25", cost: "13", planned: "100" }
const blank = { fixed: "", price: "", cost: "", planned: "" }

export default function BreakEvenCalculator({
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
  // Intl formats decimal strings without converting large quantities to doubles.
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 20 })
    .format as (value: string) => string
  const minimum = result?.minimum?.toFixed() ?? ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div
        ref={hydrate}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.inputs}</span>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="min-h-9"
            onClick={() => {
              setInput(empty ? example : blank)
              form.current?.querySelector("input")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-4">
          {fields.map((key) => (
            <div
              key={key}
              className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2"
            >
              <Label htmlFor={id + key} className="leading-snug">
                {m[key]}
              </Label>
              <Input
                id={id + key}
                name={key}
                dir="ltr"
                value={input[key]}
                inputMode={key === "planned" ? "numeric" : "decimal"}
                autoComplete="off"
                className="h-11 tabular-nums md:text-base"
                onChange={(event) =>
                  setInput({ ...input, [key]: event.currentTarget.value })
                }
                aria-invalid={!!errors[key] || undefined}
                aria-describedby={errors[key] ? id + errors[key] : undefined}
              />
            </div>
          ))}
        </div>
        {[...new Set(Object.values(errors))].map((error) => (
          <p
            key={error}
            role="alert"
            id={id + error}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        ))}
      </div>
      <div className="grid min-w-0 content-center gap-3 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium">{m.minimum}</span>
          <ToolCopyButton
            key={minimum}
            size="icon-sm"
            value={minimum}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          <bdi dir="ltr" className="text-4xl font-semibold tracking-tight">
            {minimum ? format(minimum) : "—"}
          </bdi>
          {result?.note && <p className="text-sm">{m[result.note]}</p>}
          <dl className="grid gap-2 border-t pt-3">
            {(["revenue", "contribution", "profit"] as const).map((key) => {
              const value = result?.[key]
              return (
                <div
                  key={key}
                  className="flex flex-wrap items-center justify-between gap-x-2"
                >
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd className="min-w-0 text-lg font-medium">
                    <bdi dir="ltr">{value ? format(value.toFixed()) : "—"}</bdi>
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      </div>
    </div>
  )
}
