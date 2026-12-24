import { useState, useEffect, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, example, calculate } from "./core/fund"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const fields = ["expenses", "months", "saved", "deposit"] as const

export default function EmergencyFundCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const { errors, result: r } = calculate(input, lang)
  const empty = fields.every((k) => !input[k].trim())
  const summary = r
    ? ([
        [m.months, r.months],
        [m.saved, r.saved],
        [m.coverage, r.coverage],
        [r.surplus ? m.surplus : m.gap, r.balance],
        [
          m.time,
          r.time === "reached" || r.time === "noDeposit" ? m[r.time] : r.time,
        ],
      ] as const)
    : []
  const copy = r
    ? [
        [m.target, r.target],
        [m.expenses, r.expenses],
        [m.deposit, r.deposit],
        ...summary,
      ]
        .map(([label, value]) => label + " · " + value)
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.plan}</h2>
          <Button
            className={button}
            variant="outline"
            onClick={() => {
              set(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((k) => {
          const issue = errors[k]
          return (
            <div key={k} className="grid min-w-0 gap-1.5">
              <label htmlFor={id + k} className="text-sm font-medium">
                {m[k]}
                {k === "months" && (
                  <>
                    {" "}
                    <bdi dir="ltr" className="text-muted-foreground">
                      (1–60)
                    </bdi>
                  </>
                )}
              </label>
              <Input
                ref={k === "expenses" ? first : undefined}
                id={id + k}
                value={input[k]}
                onChange={(e) =>
                  set({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
                className="h-11 tabular-nums md:text-base"
                inputMode={k === "months" ? "numeric" : "decimal"}
                autoComplete="off"
                dir="ltr"
                aria-invalid={!!issue}
                aria-describedby={issue ? id + k + "-error" : undefined}
              />
              {issue && (
                <p
                  role="alert"
                  className="text-sm text-destructive"
                  id={id + k + "-error"}
                >
                  {m[issue]}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground">{m.tip}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.target}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!r || !ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {r ? (
          <>
            <div className="grid gap-3">
              <output
                className="text-3xl font-semibold tabular-nums"
                aria-label={m.target}
              >
                <bdi dir="ltr">{r.target}</bdi>
              </output>
              <progress
                value={r.progress}
                max="100"
                className="h-2 w-full overflow-hidden rounded-full accent-primary"
                aria-label={m.saved}
              />
            </div>
            <dl className="grid gap-2">
              {summary.map(([label, value]) => (
                <div key={label} className={bar}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <table className="w-full table-fixed text-end text-sm tabular-nums">
              <caption className="pb-2 text-start text-base font-medium">
                {m.compare}
              </caption>
              <thead className="text-muted-foreground">
                <tr>
                  <th className="w-1/4 text-start font-medium">{m.period}</th>
                  <th className="px-2 text-end font-medium">{m.amount}</th>
                  <th className="text-end font-medium">{m.gap}</th>
                </tr>
              </thead>
              <tbody>
                {r.rows.map((row) => (
                  <tr key={row.months} className="border-t">
                    <th scope="row" className="py-2 text-start font-medium">
                      {row.months}
                    </th>
                    <td className="px-2">
                      <bdi>{row.amount}</bdi>
                    </td>
                    <td>
                      <bdi>{row.gap}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
      </section>
    </div>
  )
}
