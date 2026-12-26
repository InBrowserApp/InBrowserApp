/// <reference lib="es2023.intl" />
import { useId, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { compare, type InputValues } from "./core/compare"
import type english from "./messages/en.json"
export type Messages = typeof english
const example: InputValues = {
  balance: "3000",
  payment: "200",
  rate: "20",
  fee: "3",
  intro: "0",
  months: "12",
  after: "24",
}

export default function BalanceTransferCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const empty = Object.values(input).every((v) => !v)
  const { errors, result } = compare(input, lang)
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: bigint) => currency.format(`${n}e-2` as `${number}`)
  function field(key: keyof InputValues) {
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label className="self-end text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <Input
          dir="ltr"
          autoComplete="off"
          className="h-11 min-w-0 tabular-nums md:text-base"
          id={id + key}
          value={input[key]}
          inputMode={key === "months" ? "numeric" : "decimal"}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function line(label: string, value: string) {
    return (
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="font-semibold tabular-nums">
          <bdi>{value}</bdi>
        </dd>
      </div>
    )
  }
  return (
    <div
      data-tool="balance-transfer-calculator"
      className="grid min-w-0 items-start gap-4 wrap-anywhere md:grid-cols-2"
    >
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.current}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 whitespace-normal"
            onClick={() => {
              setInput(
                empty
                  ? example
                  : {
                      balance: "",
                      payment: "",
                      rate: "",
                      fee: "",
                      intro: "",
                      months: "",
                      after: "",
                    }
              )
              document.getElementById(id + "balance")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {field("balance")}
          {field("rate")}
        </div>
        <div className="grid gap-y-1.5">{field("payment")}</div>
        <h2 className="border-t pt-4 font-semibold">{m.offer}</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {field("fee")}
          {field("months")}
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {field("intro")}
          {field("after")}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
      <section
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
        role="status"
      >
        {!result ? (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        ) : (
          <>
            {result.savings !== null && (
              <div className="grid gap-1 rounded-lg bg-muted/50 p-4">
                {result.savings === 0n ? (
                  <h2 className="font-semibold">{m.equal}</h2>
                ) : (
                  <>
                    <h2 className="text-sm font-medium">
                      {result.savings > 0n ? m.saved : m.extra}
                    </h2>
                    <strong className="text-3xl tracking-tight tabular-nums">
                      <bdi>
                        {money(
                          result.savings > 0n ? result.savings : -result.savings
                        )}
                      </bdi>
                    </strong>
                  </>
                )}
              </div>
            )}
            <dl className="divide-y">
              {line(m.feeAmount, money(result.feeAmount))}
              {line(m.remaining, money(result.remaining))}
              {line(m.target, money(result.target))}
            </dl>
            {(["keep", "move"] as const).map((key) => {
              const plan = result[key]
              return (
                <div key={key} className="border-t pt-3">
                  <h2 className="font-semibold">{m[key]}</h2>
                  {typeof plan === "string" ? (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {m[plan]}
                    </p>
                  ) : (
                    <dl>
                      {line(m.duration, plan.duration.toLocaleString(lang))}
                      {line(m.interest, money(plan.interest))}
                      {line(
                        m.total,
                        money(
                          (key === "keep" ? result.start : result.transferred) +
                            plan.interest
                        )
                      )}
                    </dl>
                  )}
                </div>
              )
            })}
          </>
        )}
      </section>
    </div>
  )
}
