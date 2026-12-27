import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  maxRounds,
  blank,
  example,
  calculate,
  format,
  type Round,
} from "./core/equity"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function EquityDilutionCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const { rounds, start } = input
  const { rows, result, error, field } = calculate(input, lang)
  const numbered = (template: string, index: number) =>
    template.replace("{n}", (index + 1).toLocaleString(lang))
  const percent = (v: Parameters<typeof format>[0]) => format(v, lang)
  const split =
    result &&
    (
      [
        [m.you, result.final],
        [m.other, result.other],
        ...result.investors.map(
          (v, i) => [numbered(m.investors, i), v] as const
        ),
      ] as const
    ).map(([label, stake]) => ({
      label,
      value: percent(stake),
      width: stake.toNumber() + "%",
    }))
  const points =
    result &&
    m.points.replace(
      "{value}",
      "\u2066" + format(result.drop, lang, false) + "\u2069"
    )
  const line = (label: string, value: string) =>
    label + " · \u2066" + value + "\u2069"
  const copy =
    result &&
    split &&
    [
      line(m.start, start.trim()),
      ...rounds.flatMap((r, i) => [
        numbered(m.round, i),
        line(m.value + " (" + m[r.basis] + ")", r.value.trim()),
        line(m.raise, r.raise.trim()),
        line(m.issued, percent(rows[i]!.issued)),
        line(m.after, percent(rows[i]!.after)),
      ]),
      line(m.final, percent(result.final)),
      line(m.dilution, percent(result.dilution)),
      m.drop + " · " + points,
      m.split,
      ...split.map(({ label, value }) => line(label, value)),
      m.note,
    ].join("\n")
  function change(i: number, patch: Partial<Round>) {
    setInput({
      ...input,
      rounds: rounds.map((r, j) => (i === j ? { ...r, ...patch } : r)),
    })
  }
  function number(
    key: string,
    label: string,
    value: string,
    set: (text: string) => void
  ) {
    const bad = key === field
    return (
      <div className="grid min-w-0 content-end gap-1.5">
        <Label htmlFor={id + key} className="leading-snug">
          {label}
        </Label>
        <Input
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 min-w-0 md:text-base"
          aria-invalid={bad}
          aria-describedby={bad ? id + "error" : undefined}
          id={id + key}
          value={value}
          onChange={(e) =>
            set(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
          }
        />
      </div>
    )
  }
  const alert = error && (
    <p className="text-sm text-destructive" role="alert" id={id + "error"}>
      {m[error]}
    </p>
  )
  function stat(label: string, value: string) {
    return (
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-muted-foreground">{label}</span>
        <bdi className="font-medium tabular-nums">{value}</bdi>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        {number("start", m.start, start, (v) =>
          setInput({ ...input, start: v })
        )}
        {field === "start" && alert}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {rounds.map((r, i) => {
          const title = numbered(m.round, i)
          const row = rows[i]
          return (
            <section
              key={i}
              aria-labelledby={id + "round" + i}
              className="grid min-w-0 gap-3 border-t pt-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 id={id + "round" + i} className="font-semibold">
                  {title}
                </h2>
                {rounds.length > 1 && (
                  <Button
                    variant="ghost"
                    className="size-10 shrink-0"
                    aria-label={numbered(m.remove, i)}
                    onClick={() =>
                      setInput({
                        ...input,
                        rounds: rounds.filter((_, j) => j !== i),
                      })
                    }
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
              <div
                role="group"
                aria-label={m.basis}
                className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
              >
                {(["pre", "post"] as const).map((basis) => (
                  <Button
                    key={basis}
                    className={action}
                    aria-pressed={basis === r.basis}
                    variant={basis === r.basis ? "default" : "ghost"}
                    onClick={() => change(i, { basis })}
                  >
                    {m[basis]}
                  </Button>
                ))}
              </div>
              <div className="grid grid-cols-2 items-end gap-3">
                {number("value" + i, m.value, r.value, (v) =>
                  change(i, { value: v })
                )}
                {number("raise" + i, m.raise, r.raise, (v) =>
                  change(i, { raise: v })
                )}
              </div>
              {(field === "value" + i || field === "raise" + i) && alert}
              {row && (
                <div className="grid gap-1 text-sm">
                  {stat(m.issued, percent(row.issued))}
                  {stat(m.after, percent(row.after))}
                </div>
              )}
            </section>
          )
        })}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            disabled={rounds.length >= maxRounds}
            onClick={() => setInput({ ...input, rounds: [...rounds, blank] })}
          >
            <Plus data-icon="inline-start" />
            {m.add}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => setInput(example)}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => setInput({ start: "", rounds: [blank] })}
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={panel + " bg-muted/20"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.final}</h2>
          {copy && (
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
          )}
        </div>
        <div role="status" className="grid min-w-0 gap-3">
          {result && split && points ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {percent(result.final)}
              </bdi>
              {stat(m.dilution, percent(result.dilution))}
              {stat(m.drop, points)}
              <h3 className="mt-2 border-t pt-4 font-semibold">{m.split}</h3>
              {split.map(({ label, value, width }, i) => (
                <div className="grid gap-1.5" key={label}>
                  {stat(label, value)}
                  <div
                    aria-hidden="true"
                    className="h-2 overflow-hidden rounded-full bg-muted"
                  >
                    <div
                      className={
                        "h-full rounded-full " +
                        (i === 0 ? "bg-primary" : "bg-sky-600 dark:bg-sky-400")
                      }
                      style={{ width }}
                    />
                  </div>
                </div>
              ))}
            </>
          ) : (
            <p className="text-muted-foreground">{error ? "—" : m.empty}</p>
          )}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
    </div>
  )
}
