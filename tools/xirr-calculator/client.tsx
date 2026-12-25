import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/xirr"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = "2025-01-01 -1000\n2025-07-01 -500\n2026-01-01 1650"
const details = ["paid", "received", "net", "days"] as const

export default function XirrCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const state = calculate(input, lang)
  const result = state.kind === "valid" ? state : null
  const empty = state.kind === "empty"
  const error =
    state.kind === "lineError"
      ? m.lineError.replace("{line}", state.line.toLocaleString(lang))
      : state.kind === "valid" || state.kind === "empty"
        ? null
        : m[state.kind]
  const id = useId()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const copy = result
    ? (["rate", ...details] as const)
        .map((k) => m[k] + "\t" + result[k])
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.flows}
          </label>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : "")
              textareaRef.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={textareaRef}
          dir="ltr"
          className="field-sizing-fixed h-44 font-mono text-base leading-7"
          spellCheck={false}
          value={input}
          placeholder={example.split("\n")[0]}
          onChange={(e) => setInput(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={id + (error ? "error" : "hint")}
        />
        {error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.rate}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        <div role="status" className="grid min-w-0 gap-2">
          <strong
            dir="ltr"
            className={
              "text-start tabular-nums rtl:text-right " +
              (result && result.rate.length > 14
                ? "text-base sm:text-xl"
                : "text-3xl")
            }
          >
            {result?.rate ?? "—"}
          </strong>
          {!error && (
            <p className="text-sm text-muted-foreground">
              {result ? m.basis : m.empty}
            </p>
          )}
        </div>
        {result && (
          <dl className="grid gap-4 border-t pt-4">
            {details.map((k) => (
              <div
                key={k}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <dt className="text-sm">{m[k]}</dt>
                <dd className="font-semibold tabular-nums" dir="ltr">
                  {result[k]}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>
    </div>
  )
}
