import { useEffect, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  card,
  initial,
  normalize,
  restore,
  score,
  type Card,
  type Hole,
  type Size,
} from "./core/score"
import { ScoreTable, shown, signed } from "./score-table"
import type english from "./messages/en.json"
export type Messages = typeof english
const storageKey = "tools:stableford-calculator"
const action = "min-h-11 h-auto whitespace-normal"
export default function StablefordCalculator({
  messages: m,
}: {
  messages: Messages
}) {
  const [round, setRound] = useState(initial)
  const [previous, remember] = useState<Card>()
  const [unavailable, warn] = useState(false)
  useEffect(() => {
    try {
      setRound(restore(sessionStorage.getItem(storageKey)))
    } catch {
      warn(true)
    }
  }, [])
  const size = round.size
  const current = round[size]
  const { handicap, plus, holes } = current
  const result = score(current)
  const {
    rows,
    played,
    total,
    needsIndex,
    handicapError,
    indexError,
    scoreError,
  } = result
  const adjusted = !handicapError && Number(handicap) > 0
  const replaceMax = (s: string) => s.replace("{max}", String(size))
  function save(next: typeof round, backup?: Card) {
    setRound(next)
    remember(backup)
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      warn(true)
    }
  }
  function update(change: Partial<Card>, backup?: Card) {
    save({ ...round, [size]: { ...current, ...change } }, backup)
  }
  function edit(i: number, change: Partial<Hole>) {
    update({ holes: holes.map((h, j) => (i === j ? { ...h, ...change } : h)) })
  }
  const copy =
    total !== undefined && played
      ? [
          [
            size === 9 ? m.nine : m.eighteen,
            m.handicap,
            (plus ? "+" : "") + handicap,
          ],
          [
            m.hole,
            m.par,
            ...(needsIndex ? ["SI"] : []),
            ...(adjusted ? [m.strokes] : []),
            m.gross,
            m.net,
            m.points,
          ],
          ...rows.flatMap((row, i) => {
            const hole = holes[i]!
            return row.points === undefined
              ? []
              : [
                  [
                    i + 1,
                    hole.par,
                    ...(needsIndex ? [hole.index] : []),
                    ...(adjusted ? [signed(row.strokes)] : []),
                    row.pickup ? m.pickup : hole.gross,
                    shown(row.net),
                    row.points,
                  ],
                ]
          }),
          [m.played, played + "/" + size, m.points, total],
        ]
          .map((cells) => cells.join("\t"))
          .join("\n")
      : ""

  const table = { messages: m, holes, result, adjusted, edit }
  return (
    <div
      data-tool="stableford-calculator"
      className={
        "grid grid-cols-1 items-start gap-4 wrap-anywhere " +
        (size === 9 ? "md:grid-cols-2" : "")
      }
    >
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <div
            role="group"
            aria-label={m.holes}
            className="grid min-w-0 grid-cols-2 rounded-xl bg-muted p-1"
          >
            {([9, 18] as Size[]).map((n) => (
              <Button
                key={n}
                className={action}
                aria-pressed={n === size}
                variant={n === size ? "outline" : "ghost"}
                onClick={() => n !== size && save({ ...round, size: n })}
              >
                {n === 9 ? m.nine : m.eighteen}
              </Button>
            ))}
          </div>
          <label className="grid min-w-0 gap-1 text-sm font-medium">
            {m.handicap}
            <Input
              inputMode="numeric"
              autoComplete="off"
              value={handicap}
              aria-invalid={handicapError}
              className="h-11 w-32 max-w-full md:text-base"
              dir="ltr"
              onFocus={(e) => e.target.select()}
              onChange={(e) => update({ handicap: normalize(e.target.value) })}
            />
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="size-4 shrink-0"
              checked={plus}
              onChange={(e) => update({ plus: e.target.checked })}
            />
            {m.plus}
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-3">
          <div
            aria-live="polite"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
          >
            <div>
              {m.points}{" "}
              <strong className="ms-2 text-2xl tabular-nums">
                {shown(total)}
              </strong>
            </div>
            <div>
              {m.played}{" "}
              <bdi dir="ltr" className="ms-2 font-semibold">
                {played}/{size}
              </bdi>
            </div>
          </div>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            variant="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div className="grid gap-1 text-sm text-muted-foreground">
          <p>{m.hint}</p>
          {needsIndex && <p>{replaceMax(m.siHint)}</p>}
          {adjusted && !needsIndex && <p>H · {m.strokes}</p>}
          {unavailable && <p>{m.noStorage}</p>}
          {handicapError && (
            <p role="alert" className="text-destructive">
              {m.handicapError}
            </p>
          )}
          {indexError && (
            <p role="alert" className="text-destructive">
              {replaceMax(m.indexError)}
            </p>
          )}
          {scoreError && (
            <p role="alert" className="text-destructive">
              {m.scoreError}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {!holes.some((h) => h.gross) ? (
            <Button
              className={action}
              variant="outline"
              onClick={() => update(card(size, true), current)}
            >
              {m.example}
            </Button>
          ) : (
            <Button
              className={action}
              variant="outline"
              onClick={() =>
                update(
                  { holes: holes.map((h) => ({ ...h, gross: "" })) },
                  current
                )
              }
            >
              {m.clear}
            </Button>
          )}
          <Button
            className={action}
            variant="outline"
            onClick={() => update(card(size), current)}
          >
            {m.reset}
          </Button>
          {previous && (
            <Button
              className={action}
              variant="secondary"
              onClick={() => update(previous)}
            >
              {m.undo}
            </Button>
          )}
        </div>
      </div>
      <div
        className={
          "grid grid-cols-1 gap-4 " + (size === 18 ? "md:grid-cols-2" : "")
        }
      >
        <ScoreTable start={0} {...table} />
        {size === 18 && <ScoreTable start={9} {...table} />}
      </div>
    </div>
  )
}
