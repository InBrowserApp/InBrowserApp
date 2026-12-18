import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/irr"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { cost: "1000", flows: "300\n400\n528" }
const blank = { cost: "", flows: "" }
export default function IrrCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const { errors, result } = calculate(input, lang)
  const empty = Object.values(input).every((v) => !v.trim())
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const copy = result
    ? (["irr", "periods", "net"] as const)
        .map((k) => m[k] + "\t" + result[k])
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.inputs}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <label htmlFor={id + "cost"} className="text-sm font-medium">
          {m.cost}
        </label>
        <Input
          id={id + "cost"}
          ref={first}
          dir="ltr"
          inputMode="decimal"
          className="h-11 tabular-nums md:text-base"
          value={input.cost}
          onChange={(e) => setInput({ ...input, cost: e.target.value })}
          aria-invalid={!!errors.cost}
          aria-describedby={errors.cost ? id + "costerror" : undefined}
        />
        {errors.cost && (
          <p
            id={id + "costerror"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.costError}
          </p>
        )}
        <label htmlFor={id} className="text-sm font-medium">
          {m.flows}
        </label>
        <Textarea
          id={id}
          dir="ltr"
          className="field-sizing-fixed h-40 leading-7 tabular-nums md:text-base"
          spellCheck={false}
          value={input.flows}
          onChange={(e) => setInput({ ...input, flows: e.target.value })}
          aria-invalid={!!errors.flows}
          aria-describedby={id + (errors.flows ? "error" : "hint")}
        />
        {errors.flows && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {typeof errors.flows === "string"
              ? m[errors.flows]
              : m.lineError.replace(
                  "{line}",
                  errors.flows.toLocaleString(lang)
                )}
          </p>
        )}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.irr}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <div role="status" className="grid min-w-0 gap-2">
          <strong
            dir="ltr"
            className={
              "text-start tabular-nums rtl:text-right " +
              (result && result.irr.length > 14
                ? "text-base sm:text-xl"
                : "text-3xl")
            }
          >
            {result?.irr ?? "—"}
          </strong>
          {!Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">
              {result ? m.periodic : m.empty}
            </p>
          )}
        </div>
        {result && (
          <dl className="grid gap-4 border-t pt-4">
            {(["periods", "net"] as const).map((k) => (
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
