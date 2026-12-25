import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Dices, Minus, Plus } from "@workspace/ui/icons"
import { formatModifier, roll, types, type Sides } from "./dice"
import type english from "./messages/en.json"

export type Messages = typeof english
type Roll = ReturnType<typeof roll> & { number: number }

const pips = [
  [],
  [4],
  [2, 6],
  [2, 4, 6],
  [0, 2, 6, 8],
  [0, 2, 4, 6, 8],
  [0, 2, 3, 5, 6, 8],
]
function Face({ value, sides }: { value: number; sides: Sides }) {
  return (
    <span className="grid size-14 place-items-center rounded-xl border border-indigo-900/20 bg-linear-to-br from-indigo-500 to-indigo-700 text-2xl font-semibold text-white shadow-[0_3px_0_#312e81]">
      {sides === 6 ? (
        <svg className="size-12" viewBox="0 0 60 60" fill="currentColor">
          {pips[value]!.map((i) => (
            <circle
              key={i}
              cx={12 + (i % 3) * 18}
              cy={12 + Math.floor(i / 3) * 18}
              r="5.6"
            />
          ))}
        </svg>
      ) : (
        value
      )}
    </span>
  )
}

export default function DiceRoller({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [sides, setSides] = useState<Sides>(6)
  const [count, setCount] = useState(1)
  const [input, setInput] = useState("0")
  const [history, setHistory] = useState<Roll[]>([])
  const [failed, setFailed] = useState(false)
  const last = history[0]
  const modifier = Number(input)
  const invalid =
    !/^[+-]?\d*$/.test(input) ||
    !Number.isInteger(modifier) ||
    Math.abs(modifier) > 999
  function toss() {
    if (invalid) return
    try {
      const next = roll(count, sides, modifier)
      setHistory((previous) =>
        [
          { ...next, number: (previous[0]?.number ?? 0) + 1 },
          ...previous,
        ].slice(0, 10)
      )
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }
  return (
    <div className="grid min-w-0 gap-5 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-5 md:grid-cols-2">
        <fieldset
          disabled={!ready}
          className="grid min-w-0 gap-5 rounded-xl border p-4 sm:p-5"
        >
          <fieldset className="flex min-w-0 flex-wrap gap-2">
            <legend className="mb-2 text-sm font-medium">{m.sides}</legend>
            {types.map((n) => (
              <Button
                key={n}
                variant={n === sides ? "default" : "outline"}
                className="h-11 min-w-12 flex-1 px-2"
                dir="ltr"
                aria-pressed={n === sides}
                onClick={() => setSides(n)}
              >
                d{n}
              </Button>
            ))}
          </fieldset>
          <div className="grid grid-cols-2 gap-3 [&>div]:row-span-2 [&>div]:grid-rows-subgrid">
            <div className="grid min-w-0 gap-2">
              <Label htmlFor={id + "count"} className="leading-snug">
                {m.count}
              </Label>
              <select
                id={id + "count"}
                className="h-11 w-full rounded-lg border border-input bg-background px-3"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
              >
                {Array.from({ length: 20 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {(i + 1).toLocaleString(lang)}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid min-w-0 gap-2">
              <Label htmlFor={id} className="leading-snug">
                {m.modifier}
              </Label>
              <div className="flex min-w-0 items-center gap-1" dir="ltr">
                <Button
                  size="icon"
                  variant="outline"
                  className="h-11 w-8"
                  aria-label={m.modifier + " −1"}
                  disabled={invalid || modifier <= -999}
                  onClick={() => setInput(String(modifier - 1))}
                >
                  <Minus aria-hidden />
                </Button>
                <Input
                  id={id}
                  className="h-11 min-w-0 px-1 text-center md:text-base"
                  value={input}
                  placeholder="0"
                  inputMode="numeric"
                  autoComplete="off"
                  aria-invalid={invalid}
                  aria-describedby={invalid ? id + "error" : undefined}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => setInput(e.target.value.replace("−", "-"))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") toss()
                  }}
                />
                <Button
                  size="icon"
                  variant="outline"
                  className="h-11 w-8"
                  aria-label={m.modifier + " +1"}
                  disabled={invalid || modifier >= 999}
                  onClick={() => setInput(String(modifier + 1))}
                >
                  <Plus aria-hidden />
                </Button>
              </div>
            </div>
          </div>
          {invalid && (
            <p
              role="alert"
              className="text-sm text-destructive"
              id={id + "error"}
            >
              {m.invalid}
            </p>
          )}
          <Button
            className="h-auto min-h-12 flex-wrap text-base whitespace-normal"
            disabled={invalid}
            onClick={toss}
          >
            <Dices aria-hidden />
            {m.roll}
          </Button>
          {failed && (
            <p role="alert" className="text-sm text-destructive">
              {m.unavailable}
            </p>
          )}
        </fieldset>
        <div className="grid min-h-52 min-w-0 content-center justify-items-center gap-4 rounded-xl border bg-muted/30 p-4 text-center tabular-nums">
          <div
            role="status"
            aria-atomic="true"
            className="grid min-w-0 justify-items-center gap-4"
          >
            {last ? (
              <>
                <p className="text-sm text-muted-foreground">
                  {m.latest}{" "}
                  <bdi dir="ltr">#{last.number.toLocaleString(lang)}</bdi> ·{" "}
                  <bdi dir="ltr">{last.notation}</bdi>
                </p>
                <div
                  className="flex flex-wrap justify-center gap-3"
                  aria-hidden="true"
                  dir="ltr"
                >
                  {last.values.map((value, i) => (
                    <Face key={i} value={value} sides={last.sides} />
                  ))}
                </div>
                <span className="sr-only">{last.detail}</span>
                <p className="flex flex-wrap items-center justify-center gap-3 font-medium">
                  {m.total}
                  <strong dir="ltr" className="text-3xl">
                    {last.total.toLocaleString(lang)}
                  </strong>
                </p>
              </>
            ) : (
              <>
                <Dices
                  className="size-16 text-indigo-600 dark:text-indigo-400"
                  strokeWidth={1.4}
                  aria-hidden
                />
                <strong className="text-2xl" dir="ltr">
                  {count}d{sides}
                  {!invalid && formatModifier(modifier)}
                </strong>
              </>
            )}
          </div>
          {last && (
            <ToolCopyButton
              key={last.number}
              value={last.text}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
      </div>
      {last && (
        <section className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">{m.history}</h2>
            <Button
              variant="ghost"
              className="h-auto min-h-10 whitespace-normal"
              onClick={() => setHistory([])}
            >
              {m.clear}
            </Button>
          </div>
          <ol className="divide-y rounded-xl border px-4 tabular-nums">
            {history.map((r) => (
              <li
                key={r.number}
                dir="ltr"
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3"
              >
                <span className="font-medium">{r.notation}</span>
                <span className="min-w-0 flex-1 basis-24 text-sm text-muted-foreground">
                  {r.detail}
                </span>
                <strong>{r.total}</strong>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}
