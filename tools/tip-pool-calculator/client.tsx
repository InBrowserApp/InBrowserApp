import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { splitTips, type Participant } from "./core/pool"
import type english from "./messages/en.json"

export type Messages = typeof english

const blank = { name: "", hours: "", points: "1" }
const start = [blank, blank]
const label = "grid min-w-0 gap-1.5 text-sm font-medium"
const field = "h-11 font-normal tabular-nums md:text-base"
const button = "h-auto min-h-11 whitespace-normal"

export default function TipPoolCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [pool, setPool] = useState("")
  const [whole, setWhole] = useState(false)
  const [weighted, setWeighted] = useState(false)
  const [people, setPeople] = useState<Participant[]>(start)
  const { total, rows, payouts } = splitTips(pool, people, weighted, whole)
  const invalid = Boolean(pool.trim()) && total === null
  const empty =
    !pool &&
    !weighted &&
    people.length === start.length &&
    people.every(
      (row) => !row.name && !row.hours && row.points === blank.points
    )
  const digits = whole ? 0 : 2
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  const format = (value: bigint) =>
    money.format(Number(value) / (whole ? 1 : 100))
  const person = (i: number) =>
    m.person.replace("{n}", (i + 1).toLocaleString(lang))
  const name = (i: number) =>
    people[i]!.name.replace(/\p{Bidi_Control}/gu, "")
      .trim()
      .replace(/\s+/g, " ") || person(i)
  const summary = payouts ? m.total + " · " + format(total!) : m.pending
  const shares = payouts?.map(format)
  const copy = shares
    ? [...shares.map((p, i) => "• " + name(i) + " · " + p), summary].join("\n")
    : ""

  function update(i: number, patch: Partial<Participant>) {
    setPeople(people.map((row, j) => (i === j ? { ...row, ...patch } : row)))
  }
  function focus(i: number) {
    requestAnimationFrame(() => document.getElementById(id + i)?.focus())
  }
  return (
    <div
      data-tool="tip-pool-calculator"
      className="grid min-w-0 gap-4 wrap-anywhere"
    >
      <div className="grid min-w-0 items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <label className={label}>
          {m.pool}
          <Input
            className={field}
            autoComplete="off"
            dir="ltr"
            inputMode="decimal"
            value={pool}
            placeholder={format(0n)}
            onChange={(e) => setPool(e.target.value)}
            aria-invalid={invalid}
            aria-describedby={invalid ? id + "error" : undefined}
          />
        </label>
        {invalid && (
          <p
            id={id + "error"}
            className="text-sm text-destructive sm:order-last sm:col-span-full"
          >
            {whole ? m.wholeError : m.amountError}
          </p>
        )}
        <label className={label}>
          {m.round}
          <select
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            value={whole ? "whole" : "cents"}
            onChange={(e) => setWhole(e.target.value === "whole")}
          >
            <option value="cents">{m.cents}</option>
            <option value="whole">{m.whole}</option>
          </select>
        </label>
        <Button
          variant="outline"
          className={button + " justify-self-start"}
          onClick={() => {
            setPool(empty ? "180" : "")
            if (!empty) setWhole(false)
            setWeighted(empty)
            setPeople(
              empty
                ? [
                    { ...blank, name: "Alex", hours: "6" },
                    { ...blank, name: "Sam", hours: "4" },
                    {
                      name: "Jo",
                      hours: "4",
                      points: (0.5).toLocaleString(lang),
                    },
                  ]
                : start
            )
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div className="grid gap-1">
        <label className="flex min-h-9 w-fit cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={weighted}
            className="size-5 shrink-0 accent-primary"
            onChange={(e) => setWeighted(e.target.checked)}
          />
          {m.weighted}
        </label>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint} {weighted && m.pointsHint}
        </p>
      </div>
      <div className="grid min-w-0 gap-3">
        {people.map((row, i) => {
          const { hoursError, pointsError } = rows[i]!
          return (
            <div
              key={i}
              role="group"
              aria-label={person(i)}
              className={
                "grid min-w-0 grid-cols-2 items-end gap-3 rounded-xl border bg-card p-3 " +
                (weighted
                  ? "md:grid-cols-[1.35fr_1fr_1fr_1fr_auto]"
                  : "md:grid-cols-[1.35fr_1fr_1fr_auto]")
              }
            >
              <label
                className={
                  label + (weighted ? " col-span-full md:col-span-1" : "")
                }
              >
                {m.name}
                <Input
                  id={id + i}
                  className={field}
                  autoComplete="off"
                  dir="auto"
                  placeholder={person(i)}
                  value={row.name}
                  onChange={(e) => update(i, { name: e.target.value })}
                />
              </label>
              <label className={label}>
                {m.hours}
                <Input
                  className={field}
                  autoComplete="off"
                  dir="ltr"
                  placeholder="0:00"
                  value={row.hours}
                  onChange={(e) => update(i, { hours: e.target.value })}
                  aria-invalid={hoursError}
                  aria-describedby={hoursError ? id + "h" + i : id + "hint"}
                />
              </label>
              {weighted && (
                <label className={label}>
                  {m.points}
                  <Input
                    className={field}
                    autoComplete="off"
                    inputMode="decimal"
                    dir="ltr"
                    value={row.points}
                    onChange={(e) => update(i, { points: e.target.value })}
                    aria-invalid={pointsError}
                    aria-describedby={pointsError ? id + "p" + i : id + "hint"}
                  />
                </label>
              )}
              <div className="col-span-full flex items-end justify-between gap-2 md:contents">
                <div className="grid min-w-0 gap-1.5 text-sm font-medium">
                  {m.share}
                  <bdi className="flex min-h-11 items-center justify-self-start text-lg font-semibold tabular-nums">
                    {shares?.[i] ?? "—"}
                  </bdi>
                </div>
                {people.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-11 justify-self-end"
                    aria-label={m.remove.replace("{name}", () => name(i))}
                    onClick={() => {
                      setPeople(people.filter((_, j) => i !== j))
                      focus(Math.min(i, people.length - 2))
                    }}
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
              {hoursError && (
                <p
                  id={id + "h" + i}
                  className="col-span-full text-sm text-destructive"
                >
                  {m.timeError}
                </p>
              )}
              {pointsError && (
                <p
                  id={id + "p" + i}
                  className="col-span-full text-sm text-destructive"
                >
                  {m.pointsError}
                </p>
              )}
            </div>
          )
        })}
      </div>
      <Button
        className={button + " justify-self-start"}
        variant="outline"
        onClick={() => {
          setPeople([...people, blank])
          focus(people.length)
        }}
      >
        <Plus />
        {m.add}
      </Button>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted p-4">
        <p
          role="status"
          className={
            payouts
              ? "font-semibold tabular-nums"
              : "text-sm text-muted-foreground"
          }
        >
          {summary}
        </p>
        <ToolCopyButton
          key={copy}
          variant="default"
          className={button}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </div>
  )
}
