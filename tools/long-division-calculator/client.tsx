import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { parse, divide } from "./core/division"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english
const sample = { dividend: "835", divisor: "4" }
const empty = { dividend: "", divisor: "" }

export default function LongDivisionCalculator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [values, setValues] = useState(sample)
  const dividend = parse(values.dividend)
  const divisor = parse(values.divisor)
  const result =
    typeof dividend === "number" && typeof divisor === "number" && divisor > 0
      ? divide(dividend, divisor)
      : null
  const check = result
    ? result.divisor +
      " × " +
      result.quotient +
      " + " +
      result.remainder +
      " = " +
      result.dividend
    : ""
  const copy = result
    ? [
        m.quotient + " " + result.quotient,
        m.remainder + " " + result.remainder,
        check,
      ].join("\n")
    : ""
  const blank = !values.dividend && !values.divisor
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid min-w-0 content-center gap-3 rounded-xl border bg-card p-4">
          {(["dividend", "divisor"] as const).map((key) => {
            const value = key === "dividend" ? dividend : divisor
            const error =
              value === "invalid"
                ? m.invalid
                : key === "divisor" && value === 0
                  ? m.zero
                  : null
            return (
              <div key={key} className="grid gap-1.5">
                <label className="grid gap-1.5 text-sm font-medium">
                  {m[key]}
                  <Input
                    ref={key === "dividend" ? first : undefined}
                    className="h-11 font-mono text-base md:text-lg"
                    dir="ltr"
                    inputMode="numeric"
                    autoComplete="off"
                    value={values[key]}
                    placeholder={sample[key]}
                    onChange={(e) =>
                      setValues({ ...values, [key]: e.target.value })
                    }
                    aria-invalid={!!error}
                    aria-describedby={error ? id + key : undefined}
                  />
                </label>
                {error && (
                  <p
                    className="text-sm text-destructive"
                    role="alert"
                    id={id + key}
                  >
                    {error}
                  </p>
                )}
              </div>
            )
          })}
          <Button
            className="min-h-10 justify-self-start"
            variant="outline"
            onClick={() => {
              setValues(blank ? sample : empty)
              first.current?.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 content-center gap-3 rounded-xl border bg-muted/40 p-4">
          <div role="status" className="grid gap-3">
            {(["quotient", "remainder"] as const).map((key) => (
              <div
                key={key}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <span className="font-medium">{m[key]}</span>
                <bdi className="text-2xl font-semibold tabular-nums" dir="ltr">
                  {result?.[key] ?? "—"}
                </bdi>
              </div>
            ))}
          </div>
          <div className="grid gap-1 border-t pt-3 text-sm">
            <span className="text-muted-foreground">{m.check}</span>
            <bdi className="tabular-nums" dir="ltr">
              {check || "—"}
            </bdi>
          </div>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="min-h-10 justify-self-start"
          />
        </div>
      </div>
      {result && (
        <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
          <div className="grid min-w-0 gap-2 rounded-xl border p-4">
            <h2 className="font-heading text-lg font-semibold">{m.diagram}</h2>
            <Diagram result={result} />
          </div>
          <section className="grid min-w-0 gap-2 p-4">
            <h2 className="font-heading text-lg font-semibold">{m.steps}</h2>
            <ol className="grid list-decimal gap-4 ps-5 marker:font-semibold">
              {result.steps.map((step, i) => (
                <li key={i}>
                  <p className="text-sm leading-relaxed">
                    {(i ? m.bring : m.start)
                      .replace("{digit}", step.down)
                      .replace("{part}", String(step.part))}{" "}
                    {m.write.replace("{digit}", String(step.digit))}
                  </p>
                  <bdi className="mt-1 block font-mono text-sm" dir="ltr">
                    {step.part} − {step.digit} × {result.divisor} ={" "}
                    {step.remainder}
                  </bdi>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </div>
  )
}
