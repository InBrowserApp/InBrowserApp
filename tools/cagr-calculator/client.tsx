import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Field } from "./core/growth"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = { start: "10000", end: "13310", years: "3", months: "" }
const blank = { start: "", end: "", years: "", months: "" }

export default function CagrCalculator({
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
  const annual = result?.annual.text ?? ""
  function field(key: Field) {
    const error = errors[key]
    const duration = key === "years" || key === "months"
    return (
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          name={key}
          dir="ltr"
          value={input[key]}
          inputMode={duration ? "numeric" : "decimal"}
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          placeholder={duration ? "0" : undefined}
          onChange={(event) =>
            setInput({ ...input, [key]: event.currentTarget.value })
          }
          aria-invalid={!!error || undefined}
          aria-describedby={error ? id + error : undefined}
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div
        ref={hydrate}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid grid-cols-2 gap-3">
          {field("start")}
          {field("end")}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.duration}</span>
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
        <div className="grid grid-cols-2 gap-3">
          {field("years")}
          {field("months")}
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
      <div className="grid min-w-0 content-center gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium">{m.annual}</span>
          <ToolCopyButton
            key={annual}
            size="icon-sm"
            value={annual}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid gap-4 tabular-nums">
          <bdi dir="ltr" className="text-4xl font-semibold tracking-tight">
            {result?.annual.display ?? "—"}
          </bdi>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
            <span className="text-sm text-muted-foreground">{m.total}</span>
            <bdi dir="ltr" className="text-xl font-medium">
              {result?.total.display ?? "—"}
            </bdi>
          </div>
        </div>
      </div>
    </div>
  )
}
