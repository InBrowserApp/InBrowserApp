import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { cents, settle, participant, instruction } from "./core/settle"
import type english from "./messages/en.json"

export type Messages = typeof english
function blank() {
  return { name: "", paid: "" }
}

export default function GroupExpenseCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const example = [
    { name: m.first, paid: "120" },
    { name: m.second, paid: "45" },
    { name: m.third, paid: "0" },
  ]
  const [people, setPeople] = useState(example)
  const empty = people.every((p) => !p.name && !p.paid)
  const labels = people.map((_, i) =>
    m.person.replace("{number}", (i + 1).toLocaleString(lang))
  )
  const names = people.map(({ name }, i) => participant(name, labels[i]!))
  const duplicates = names.map(
    (name) => names.indexOf(name) !== names.lastIndexOf(name)
  )
  const amounts = people.map((p) => cents(p.paid, lang))
  const duplicate = duplicates.includes(true)
  const invalid = amounts.includes("invalid")
  const error = duplicate || invalid
  const result =
    !error && amounts.every((n) => typeof n === "number")
      ? settle(amounts)
      : null
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  function money(n: number) {
    return format.format(n / 100)
  }
  const lines =
    result?.transfers.map((t) =>
      instruction(m.transfer, names[t.from]!, names[t.to]!, money(t.amount))
    ) ?? []
  const copy = result
    ? [
        m.total + " " + money(result.total),
        ...(lines.length ? lines : [m.settled]),
      ].join("\n")
    : ""
  function change(i: number, key: "name" | "paid", value: string) {
    setPeople(people.map((p, j) => (i === j ? { ...p, [key]: value } : p)))
  }
  function focus(index: number) {
    requestAnimationFrame(() =>
      document.getElementById(id + "-name-" + index)?.focus()
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.payments}</h2>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setPeople(empty ? example : [blank(), blank(), blank()])
              focus(0)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2">
          <span className="text-sm font-medium">{m.name}</span>
          <span className="text-sm font-medium">{m.paid}</span>
          <span />
          {people.map((p, i) => (
            <div key={i} className="contents">
              <Input
                dir="auto"
                id={id + "-name-" + i}
                maxLength={100}
                autoComplete="off"
                aria-label={labels[i] + " · " + m.name}
                placeholder={labels[i]}
                aria-invalid={duplicates[i]}
                aria-describedby={duplicates[i] ? id + "-duplicate" : undefined}
                className="h-11 min-w-0 px-2 md:text-base"
                value={p.name}
                onChange={(e) => change(i, "name", e.target.value)}
              />
              <Input
                dir="ltr"
                autoComplete="off"
                inputMode="decimal"
                aria-label={labels[i] + " · " + m.paid}
                aria-invalid={amounts[i] === "invalid"}
                aria-describedby={
                  amounts[i] === "invalid" ? id + "-amount" : id
                }
                className="h-11 min-w-0 px-2 tabular-nums md:text-base"
                value={p.paid}
                onChange={(e) => change(i, "paid", e.target.value)}
              />
              <Button
                size="icon"
                variant="ghost"
                className="size-11"
                disabled={people.length === 2}
                aria-label={m.remove.replace(
                  "{number}",
                  (i + 1).toLocaleString(lang)
                )}
                onClick={() => {
                  setPeople(people.filter((_, j) => i !== j))
                  focus(Math.min(i, people.length - 2))
                }}
              >
                <Trash2 />
              </Button>
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          className="h-auto min-h-11 whitespace-normal"
          disabled={people.length >= 100}
          onClick={() => {
            setPeople([...people, blank()])
            focus(people.length)
          }}
        >
          <Plus />
          {m.add}
        </Button>
        <p id={id} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {error && (
          <div role="alert" className="grid gap-1 text-sm text-destructive">
            {duplicate && <p id={id + "-duplicate"}>{m.duplicate}</p>}
            {invalid && <p id={id + "-amount"}>{m.amountError}</p>}
          </div>
        )}
      </div>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex min-h-10 items-center justify-between gap-2">
          <h2 className="font-semibold">{m.transfers}</h2>
          <ToolCopyButton
            key={copy}
            size="icon-sm"
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          {result ? (
            <>
              {lines.length ? (
                <ul className="grid min-w-0 gap-2">
                  {lines.map((line, i) => (
                    <li
                      key={i}
                      className="rounded-lg border bg-card px-3 py-3 font-medium"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{m.settled}</p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 font-medium">
                {m.total}
                <bdi>{money(result.total)}</bdi>
              </div>
              <div className="flex justify-between gap-2 text-sm text-muted-foreground">
                {m.name}
                <span>{m.share}</span>
              </div>
              {names.map((name, i) => (
                <div
                  key={i}
                  className="flex min-w-0 flex-wrap justify-between gap-2 text-sm"
                >
                  <bdi>{name}</bdi>
                  <bdi>{money(result.shares[i]!)}</bdi>
                </div>
              ))}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {error ? "—" : m.missing}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
