import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  compare,
  cycles,
  blank,
  type Plan,
  type Cycle,
} from "./core/subscriptions"
import type english from "./messages/en.json"
export type Messages = typeof english
const rows = ["current", "savings", "remaining"] as const
const periods = ["month", "year"] as const
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const line =
  "min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 md:grid-cols-[1fr_1fr_1fr_1fr_auto]"
export default function SubscriptionCostCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const example: Plan[] = [
    { ...blank, name: m.video, amount: "12" },
    { ...blank, name: m.cloud, amount: "60", cycle: "yearly" },
    { ...blank, name: m.gym, amount: "20", cycle: "fourWeeks", drop: true },
  ]
  const [plans, setPlans] = useState(example)
  const { errors, result } = compare(plans, lang)
  const empty = !result && !errors.size
  function edit(i: number, patch: Partial<Plan>) {
    setPlans(plans.map((p, j) => (j === i ? { ...p, ...patch } : p)))
  }
  function focus(i: number) {
    requestAnimationFrame(() =>
      document.getElementById(id + "amount" + i)?.focus()
    )
  }
  const copy = result
    ? rows
        .map((k) =>
          [
            m[k],
            ...periods.map((period) => m[period] + " — " + result[k][period]),
          ].join("\n")
        )
        .join("\n\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]">
      <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.summary}</h2>
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="min-w-0 overflow-x-auto">
          <table className="w-full text-end text-sm tabular-nums max-sm:block sm:text-base">
            <thead className="text-muted-foreground max-sm:sr-only">
              <tr>
                <td />
                {periods.map((period) => (
                  <th
                    key={period}
                    className="ps-3 pb-2 text-end font-medium"
                    scope="col"
                  >
                    {m[period]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {rows.map((k) => (
                <tr
                  key={k}
                  className={
                    "max-sm:grid max-sm:gap-1 max-sm:py-2 " +
                    (k === "savings"
                      ? "border-y font-semibold text-emerald-800 dark:text-emerald-300"
                      : "")
                  }
                >
                  <th scope="row" className="text-start font-medium sm:py-2">
                    {m[k]}
                  </th>
                  {periods.map((period) => (
                    <td
                      key={period}
                      className="max-sm:flex max-sm:flex-wrap max-sm:justify-end max-sm:gap-x-2 sm:ps-3"
                    >
                      <span
                        aria-hidden="true"
                        className="me-auto text-start font-normal text-muted-foreground sm:hidden"
                      >
                        {m[period]}
                      </span>
                      <bdi className="whitespace-nowrap" dir="ltr">
                        {result?.[k][period] ?? "—"}
                      </bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.plans}</h2>
          <Button
            size="sm"
            variant="ghost"
            className={action}
            onClick={() => {
              setPlans(empty ? example : [blank])
              focus(0)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {empty ? m.empty : m.hint}
        </p>
        <div className="grid min-w-0 divide-y">
          <div
            className={line + " hidden pb-2 text-sm font-medium md:grid"}
            aria-hidden="true"
          >
            <span>{m.amount}</span>
            <span>{m.name}</span>
            <span>{m.cycle}</span>
            <span />
            <span className="w-11" />
          </div>
          {plans.map((p, i) => {
            const plan = m.plan.replace("{n}", (i + 1).toLocaleString(lang))
            const error = errors.has(i)
            return (
              <fieldset key={i} className={line + " grid py-3"}>
                <legend className="sr-only">{plan}</legend>
                <label className="col-span-2 grid min-w-0 gap-1 text-sm md:col-span-1">
                  <span className="md:sr-only">{m.amount}</span>
                  <Input
                    id={id + "amount" + i}
                    dir="ltr"
                    className="h-11 min-w-0 tabular-nums md:text-base"
                    inputMode="decimal"
                    autoComplete="off"
                    value={p.amount}
                    onChange={(e) => edit(i, { amount: e.target.value })}
                    aria-invalid={error}
                    aria-describedby={error ? id + "error" + i : undefined}
                  />
                </label>
                <label className="col-span-2 grid min-w-0 gap-1 text-sm md:col-span-1">
                  <span className="md:sr-only">{m.name}</span>
                  <Input
                    dir="auto"
                    className="h-11 min-w-0 md:text-base"
                    value={p.name}
                    autoComplete="off"
                    onChange={(e) => edit(i, { name: e.target.value })}
                  />
                </label>
                <label className="col-span-2 grid min-w-0 gap-1 text-sm md:col-span-1">
                  <span className="md:sr-only">{m.cycle}</span>
                  <select
                    className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
                    value={p.cycle}
                    onChange={(e) =>
                      edit(i, { cycle: e.target.value as Cycle })
                    }
                  >
                    {cycles.map((k) => (
                      <option key={k} value={k}>
                        {m[k]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                  <input
                    className="size-5 shrink-0 accent-primary"
                    type="checkbox"
                    checked={p.drop}
                    onChange={(e) => edit(i, { drop: e.target.checked })}
                  />
                  <span>{m.drop}</span>
                </label>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11"
                  aria-label={m.remove.replace("{plan}", plan)}
                  onClick={() => {
                    setPlans(
                      plans.length === 1
                        ? [blank]
                        : plans.filter((_, j) => i !== j)
                    )
                    focus(Math.max(0, Math.min(i, plans.length - 2)))
                  }}
                >
                  <Trash2 />
                </Button>
                {error && (
                  <p
                    id={id + "error" + i}
                    role="alert"
                    className="col-span-full text-sm text-destructive"
                  >
                    {m.error}
                  </p>
                )}
              </fieldset>
            )
          })}
        </div>
        <Button
          className={action}
          variant="outline"
          disabled={plans.length >= 100}
          onClick={() => {
            setPlans([...plans, blank])
            focus(plans.length)
          }}
        >
          <Plus />
          {m.add}
        </Button>
      </section>
    </div>
  )
}
