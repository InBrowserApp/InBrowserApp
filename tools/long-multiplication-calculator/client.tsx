import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { read, multiply } from "./core/multiply"
import { Work } from "./work"
import type english from "./messages/en.json"
export type Messages = typeof english
const sample = { first: "347", second: "26" }
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function LongMultiplicationCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState(sample)
  const first = read(form.first, lang)
  const second = read(form.second, lang)
  const result = first && second && multiply(first, second, lang)
  const blank = !form.first.trim() && !form.second.trim()
  const errors = {
    first: !first && !!form.first.trim(),
    second: !second && !!form.second.trim(),
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5 md:grid-cols-2">
        <div className="grid min-w-0 gap-3">
          <div className="grid grid-cols-2 gap-3">
            {(["first", "second"] as const).map((key) => (
              <label
                key={key}
                className="flex h-full min-w-0 flex-col justify-between gap-2 text-sm font-medium"
              >
                {m[key]}
                <Input
                  ref={key === "first" ? input : undefined}
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 font-mono text-base"
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  aria-invalid={errors[key]}
                  aria-describedby={errors[key] ? id : undefined}
                />
              </label>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              className={action}
              variant="outline"
              disabled={blank}
              onClick={() =>
                setForm({ first: form.second, second: form.first })
              }
            >
              <ArrowLeftRight />
              {m.swap}
            </Button>
            <Button
              className={action}
              variant="outline"
              onClick={() => {
                setForm(blank ? sample : { first: "", second: "" })
                input.current!.focus()
              }}
            >
              {blank ? <BookOpen /> : <Eraser />}
              {blank ? m.example : m.clear}
            </Button>
          </div>
        </div>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg bg-muted/50 p-4">
          <div
            aria-live="polite"
            className="grid min-w-0 gap-1 text-sm text-muted-foreground"
          >
            {result ? (
              <>
                <span>{m.product}</span>
                <strong
                  dir="ltr"
                  className="font-mono text-2xl text-foreground"
                >
                  {result.answer}
                </strong>
              </>
            ) : errors.first || errors.second ? (
              <p role="alert" id={id} className="text-destructive">
                {m.invalid}
              </p>
            ) : (
              m.empty
            )}
          </div>
          {result && (
            <ToolCopyButton
              key={result.answer}
              value={result.answer}
              className={action}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
      </div>
      {result && (
        <Work key={form.first + ":" + form.second} result={result} m={m} />
      )}
    </div>
  )
}
