import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/npv"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { cost: "10000", rate: "10", flows: "3000\n4200\n6800" }
const blank = { cost: "", rate: "", flows: "" }
export default function NpvCalculator({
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
  const number = new Intl.NumberFormat(lang)
  const headings = [m.period, m.cash, m.present]
  const rows =
    result?.rows.map(({ cash, present }, i) => [
      number.format(i),
      cash,
      present,
    ]) ?? []
  const copy = result
    ? [[m.npv, result.npv], [m.future, result.future], [], headings, ...rows]
        .map((r) => r.join("\t"))
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[2fr_3fr]">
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
        {(["cost", "rate"] as const).map((k) => (
          <div key={k} className="grid min-w-0 gap-1.5">
            <label htmlFor={id + k} className="text-sm font-medium">
              {m[k]}
            </label>
            <Input
              id={id + k}
              ref={k === "cost" ? first : undefined}
              dir="ltr"
              className="h-11 tabular-nums md:text-base"
              inputMode="decimal"
              value={input[k]}
              onChange={(e) => setInput({ ...input, [k]: e.target.value })}
              aria-invalid={!!errors[k]}
              aria-describedby={errors[k] ? id + k + "error" : undefined}
            />
            {errors[k] && (
              <p
                id={id + k + "error"}
                role="alert"
                className="text-sm text-destructive"
              >
                {k === "rate" ? m.rateError : m.costError}
              </p>
            )}
          </div>
        ))}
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
            {errors.flows === "limit"
              ? m.limit
              : m.lineError.replace("{line}", number.format(errors.flows))}
          </p>
        )}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.npv}</h2>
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
            className="text-start text-3xl tabular-nums rtl:text-right"
          >
            {result?.npv ?? "—"}
          </strong>
          {!Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">
              {result ? m[result.sign] : m.empty}
            </p>
          )}
        </div>
        {result && (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t pt-4 text-sm">
              <span>{m.future}</span>
              <strong dir="ltr" className="text-base tabular-nums">
                {result.future}
              </strong>
            </div>
            <div
              role="region"
              aria-label={m.flows + " · " + m.present}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Enable keyboard scrolling through long cash flow tables.
              tabIndex={0}
              className="max-h-80 min-w-0 overflow-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
            >
              <table className="w-full text-end text-sm tabular-nums">
                <thead className="sticky top-0 bg-muted">
                  <tr>
                    {headings.map((h) => (
                      <th
                        scope="col"
                        key={h}
                        className="p-2 text-end font-medium first:text-start"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {rows.map(([period, cash, present]) => (
                    <tr key={period}>
                      <th scope="row" className="p-2 text-start font-normal">
                        {period}
                      </th>
                      <td className="p-2 whitespace-nowrap">
                        <bdi dir="ltr">{cash}</bdi>
                      </td>
                      <td className="p-2 whitespace-nowrap">
                        <bdi dir="ltr">{present}</bdi>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  )
}
