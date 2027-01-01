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
  const [active, select] = useState(0)
  function update(next: typeof form) {
    setForm(next)
    select(0)
  }
  const first = read(form.first, lang)
  const second = read(form.second, lang)
  const result = first && second && multiply(first, second, lang)
  const blank = !form.first && !form.second
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5 md:grid-cols-2">
        <div className="grid min-w-0 gap-3">
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            {(["first", "second"] as const).map((key) => {
              const error =
                !!form[key].trim() && !(key === "first" ? first : second)
              return (
                <div
                  key={key}
                  className="row-span-2 grid min-w-0 grid-rows-subgrid"
                >
                  <label className="flex flex-col justify-between gap-2 text-sm font-medium">
                    {m[key]}
                    <Input
                      ref={key === "first" ? input : undefined}
                      dir="ltr"
                      inputMode="decimal"
                      autoComplete="off"
                      className="h-11 font-mono text-base"
                      value={form[key]}
                      onChange={(e) =>
                        update({ ...form, [key]: e.target.value })
                      }
                      aria-invalid={error}
                      aria-describedby={error ? id + key : undefined}
                    />
                  </label>
                  {error && (
                    <p
                      role="alert"
                      id={id + key}
                      className="text-sm text-destructive"
                    >
                      {m.invalid}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              className={action}
              variant="outline"
              disabled={blank}
              onClick={() => update({ first: form.second, second: form.first })}
            >
              <ArrowLeftRight />
              {m.swap}
            </Button>
            <Button
              className={action}
              variant="outline"
              onClick={() => {
                update(blank ? sample : { first: "", second: "" })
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
      {result && <Work result={result} active={active} select={select} m={m} />}
    </div>
  )
}
