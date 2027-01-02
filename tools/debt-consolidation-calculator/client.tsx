import { moneyFormatter } from "@workspace/cash-flows"
import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  example,
  compare,
  fields,
  terms,
  type Debt,
  type Offer,
} from "./core/compare"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank = { balance: "", rate: "", payment: "" }
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const rows = ["first", "months", "last", "interest", "fee", "total"] as const

export default function DebtConsolidationCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [debts, setDebts] = useState<Debt[]>(example.debts)
  const [offer, setOffer] = useState<Offer>(example.offer)
  const { accounts, errors, result: r } = compare(debts, offer, lang)
  const format = moneyFormatter(lang)
  const number = new Intl.NumberFormat(lang).format
  const amount = (v: bigint | number) =>
    typeof v === "number" ? number(v) : format(v)
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const early =
    r && r.newLoan.months < r.term
      ? m.early.replace("{n}", isolate(number(r.term)))
      : ""
  const wide =
    r &&
    Math.max(format(r.current.total).length, format(r.newLoan.total).length) > 9
  const copy = r
    ? [
        m.principal + " · " + isolate(amount(r.principal)),
        ...(["current", "newLoan"] as const).map((k) =>
          [
            m[k],
            ...rows.map((key) => m[key] + " · " + isolate(amount(r[k][key]))),
          ].join("\n")
        ),
        m[r.status] + " · " + isolate(amount(r.difference)),
        ...(r.warning ? [m.warning] : []),
        ...(early ? [early] : []),
        m.note,
      ].join("\n\n")
    : ""
  function focus(i: number) {
    requestAnimationFrame(() =>
      document.getElementById(id + i + "balance")?.focus()
    )
  }
  function field(key: keyof Debt | keyof Offer, index?: number) {
    const loan = index === undefined
    const label = loan ? m.loan : m.debt.replace("{n}", number(index + 1))
    const name = id + (index ?? "offer") + key
    const error = (loan ? errors : accounts[index]!.errors)[key]
    return (
      <div key={key} className="row-span-3 grid min-w-0 grid-rows-subgrid">
        <label
          htmlFor={name}
          className="self-end text-sm font-medium hyphens-auto"
        >
          <span className="sr-only">{label} · </span>
          {m[key]}
        </label>
        <Input
          id={name}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          autoComplete="off"
          inputMode={key === "term" ? "numeric" : "decimal"}
          value={
            loan ? offer[key as keyof Offer] : debts[index]![key as keyof Debt]
          }
          aria-invalid={!!error}
          aria-describedby={error ? name + "error" : undefined}
          onChange={(e) => {
            const value = e.target.value.replace(/\p{Bidi_Control}/gu, "")
            if (loan) setOffer({ ...offer, [key]: value })
            else
              setDebts(
                debts.map((row, i) =>
                  i === index ? { ...row, [key]: value } : row
                )
              )
          }}
        />
        {error && (
          <p
            id={name + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <h2 className="font-medium">{m.debts}</h2>
        {debts.map((_, i) => (
          <fieldset key={i} className="grid min-w-0 gap-2 border-t pt-2">
            <div className={bar}>
              <h3 className="text-sm font-semibold">
                {m.debt.replace("{n}", number(i + 1))}
              </h3>
              {debts.length > 2 && (
                <Button
                  className="size-11"
                  variant="ghost"
                  aria-label={m.remove.replace("{n}", number(i + 1))}
                  onClick={() => {
                    setDebts(debts.filter((_, j) => i !== j))
                    focus(Math.min(i, debts.length - 2))
                  }}
                >
                  <Trash2 />
                </Button>
              )}
            </div>
            <div className="grid min-w-0 grid-cols-3 gap-2">
              {fields.map((k) => field(k, i))}
            </div>
          </fieldset>
        ))}
        {debts.length < 10 && (
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              setDebts([...debts, blank])
              focus(debts.length)
            }}
          >
            <Plus />
            {m.add}
          </Button>
        )}
        <h2 className="border-t pt-4 font-medium">{m.loan}</h2>
        <div className="grid min-w-0 grid-cols-3 gap-2">
          {terms.map((k) => field(k))}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              setDebts(example.debts)
              setOffer(example.offer)
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setDebts([blank, blank])
              setOffer({ rate: "", term: "", fee: "" })
              focus(0)
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.comparison}</h2>
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        {r ? (
          <>
            <div role="status" className="grid gap-2">
              <div className="text-sm text-muted-foreground">{m[r.status]}</div>
              <strong className="text-2xl tabular-nums sm:text-3xl">
                <bdi dir="ltr">{amount(r.difference)}</bdi>
              </strong>
              {r.warning && <p className="text-sm font-medium">{m.warning}</p>}
            </div>
            <div className={bar + " border-t pt-4 text-sm"}>
              {m.principal}
              <bdi dir="ltr" className="font-semibold tabular-nums">
                {amount(r.principal)}
              </bdi>
            </div>
            <div className="@container">
              <table
                aria-label={m.comparison}
                className={
                  "w-full text-end text-sm tabular-nums [&_td]:whitespace-nowrap " +
                  (wide
                    ? "@max-[28rem]:[&_span]:inline @max-[28rem]:[&_td]:flex @max-[28rem]:[&_td]:justify-between @max-[28rem]:[&_thead]:sr-only @max-[28rem]:[&_tr]:grid"
                    : "")
                }
              >
                <thead>
                  <tr>
                    <td className="w-[34%] min-w-20" />
                    <th scope="col" className="p-1 text-end">
                      {m.current}
                    </th>
                    <th scope="col" className="p-1 text-end">
                      {m.newLoan}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((k) => (
                    <tr
                      key={k}
                      className={
                        "border-t " +
                        (k === "total" ? "font-semibold" : "font-normal")
                      }
                    >
                      <th
                        scope="row"
                        className="py-3 pe-1 text-start font-[inherit] hyphens-auto"
                      >
                        {m[k]}
                      </th>
                      {(["current", "newLoan"] as const).map((plan) => (
                        <td key={plan} className="p-1 text-end">
                          <span
                            aria-hidden="true"
                            className="hidden pe-2 text-start whitespace-normal"
                          >
                            {m[plan]}
                          </span>
                          <bdi dir="ltr">{amount(r[plan][k])}</bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {early && <p className="text-sm">{early}</p>}
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        ) : (
          !Object.keys(errors).length &&
          accounts.every((a) => !Object.keys(a.errors).length) && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
      </section>
    </div>
  )
}
