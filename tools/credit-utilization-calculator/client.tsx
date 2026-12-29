/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, blank, example, type Card } from "./core/utilization"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const pair = "flex min-w-0 flex-wrap items-center justify-between gap-2"

export default function CreditUtilizationCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [cards, setCards] = useState([blank])
  const [target, setTarget] = useState("")
  const empty =
    !target && cards.length === 1 && !cards[0]!.balance && !cards[0]!.limit
  const { rows, targetError, total } = calculate(cards, target, lang)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  const amount = (cents: bigint) => money.format(`${cents}e-2` as `${number}`)
  function ratio(balance: bigint, limit: bigint, goal?: bigint | null) {
    const points = (balance * 10000n + limit / 2n) / limit
    if (balance && !points) return "<" + percent.format(0.0001)
    const formatted = percent.format(`${points}e-4` as `${number}`)
    // Rounding must not imply that the target or the credit limit was met.
    return (points === goal || points === 10000n) &&
      balance * 10000n > points * limit
      ? ">" + formatted
      : formatted
  }
  const name = (i: number) =>
    m.card.replace("{number}", (i + 1).toLocaleString(lang))
  const rates = rows.map(({ balance, limit }) =>
    balance !== null && limit ? ratio(balance, limit) : ""
  )
  const overall = total && ratio(total.balance, total.limit, total.rate)
  const details: [string, string][] = []
  if (total) {
    details.push(
      [m.totalBalance, amount(total.balance)],
      [m.totalLimit, amount(total.limit)]
    )
    if (total.payment !== null) {
      details.push(
        [m.target, percent.format(Number(total.rate) / 10000)],
        [m.payment, amount(total.payment)]
      )
    }
  }
  const copy = overall
    ? [
        [m.overall, overall],
        ...details,
        ...rates.map((rate, i) => [name(i), rate]),
      ]
        .map(
          ([label, value]) =>
            label +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""

  function replace(next: Card[], i: number) {
    setCards(next)
    requestAnimationFrame(() =>
      document.getElementById(id + "balance" + i)?.focus()
    )
  }
  function field(key: keyof Card | "target", i = 0) {
    const value = key === "target" ? target : cards[i]![key]
    const invalid =
      key === "target"
        ? targetError
        : !!value.trim() &&
          (key === "limit" ? !rows[i]!.limit : rows[i]!.balance === null)
    const keyId = id + key + i
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5 text-sm">
        <label htmlFor={keyId} className="self-end font-medium">
          {m[key]}
        </label>
        <Input
          id={keyId}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          inputMode="decimal"
          autoComplete="off"
          required={key !== "target"}
          placeholder={key === "target" ? m.optional : undefined}
          aria-invalid={invalid}
          aria-describedby={invalid ? keyId + "error" : undefined}
          value={value}
          onChange={(e) => {
            const text = e.target.value.replace(/\p{Bidi_Control}/gu, "")
            if (key === "target") setTarget(text)
            else
              setCards(
                cards.map((card, j) =>
                  j === i ? { ...card, [key]: text } : card
                )
              )
          }}
        />
        {invalid && (
          <span
            id={keyId + "error"}
            aria-live="polite"
            className="text-destructive"
          >
            {m[`${key}Error`]}
          </span>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[6fr_5fr]">
      <fieldset className={panel} disabled={!ready}>
        <div className={pair}>
          <Button
            variant="outline"
            className={action}
            disabled={!empty}
            onClick={() => {
              setTarget("20")
              replace(example, 0)
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={empty}
            onClick={() => {
              setTarget("")
              replace([blank], 0)
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {cards.map((_, i) => (
          <fieldset
            key={i}
            className="grid min-w-0 gap-2 border-t pt-3"
            aria-label={name(i)}
          >
            <div className={pair}>
              <span className="font-medium">{name(i)}</span>
              <div className="flex items-center gap-2">
                <bdi className="font-semibold tabular-nums" dir="ltr">
                  {rates[i]}
                </bdi>
                {cards.length > 1 && (
                  <Button
                    className="size-10"
                    size="icon"
                    variant="ghost"
                    aria-label={m.remove.replace("{card}", name(i))}
                    onClick={() =>
                      replace(
                        cards.filter((_, j) => i !== j),
                        Math.min(i, cards.length - 2)
                      )
                    }
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-3">
              {field("balance", i)}
              {field("limit", i)}
            </div>
          </fieldset>
        ))}
        <Button
          variant="outline"
          className={action}
          onClick={() => replace([...cards, blank], cards.length)}
        >
          <Plus />
          {m.add}
        </Button>
        <div className="grid border-t pt-4">{field("target")}</div>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <h2 className="font-medium">{m.overall}</h2>
        <div className="grid min-w-0 gap-4" role="status">
          {overall ? (
            <>
              <bdi
                dir="ltr"
                className={
                  overall.length > 13
                    ? "text-lg font-semibold"
                    : "text-3xl font-semibold"
                }
              >
                {overall}
              </bdi>
              <dl className="grid min-w-0 gap-3">
                {details.map(([key, value]) => (
                  <div key={key} className={pair + " border-t pt-3"}>
                    <dt>{key}</dt>
                    <dd className="font-medium">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {total?.payment === 0n && <p className="text-sm">{m.met}</p>}
              {total?.payment != null && (
                <p className="text-sm text-muted-foreground">{m.note}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <ToolCopyButton
          className={action + " justify-self-start"}
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
