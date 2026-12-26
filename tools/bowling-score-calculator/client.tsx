import { useEffect, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { RotateCcw, Undo2 } from "@workspace/ui/icons"
import { game, restore } from "./core/score"
import type english from "./messages/en.json"

export type Messages = typeof english
const storageKey = "tools:bowling-score-calculator"

export default function BowlingScoreCalculator({
  messages: m,
}: {
  messages: Messages
}) {
  const [saved, set] = useState<number[] | null>(null)
  const [previous, remember] = useState<number[]>([])
  const [unavailable, warn] = useState(false)
  useEffect(() => {
    try {
      set(restore(sessionStorage.getItem(storageKey)))
    } catch {
      warn(true)
      set([])
    }
  }, [])
  const rolls = saved ?? []
  const { frames, next, total, maximum } = game(rolls)
  const keyboardRoll = useRef<number | null>(null)
  const focusTarget = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const pin = keyboardRoll.current
    if (pin !== null && (!next || pin > next.pins)) focusTarget.current?.focus()
    keyboardRoll.current = null
  }, [next])
  const labels: Record<string, string> = {
    X: m.strike,
    "/": m.spare,
    "–": m.miss,
  }
  const current = next
    ? m.current
        .replace("{frame}", String(next.frame))
        .replace("{ball}", String(next.ball))
    : m.complete

  function update(values: number[], backup: number[] = []) {
    remember(backup)
    set(values)
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(values))
    } catch {
      warn(true)
    }
  }
  const copy = [
    [m.frame, m.rolls, m.total],
    ...frames.flatMap(({ marks, total, pending }, i) =>
      marks.length
        ? [[i + 1, marks.join(" "), total ?? (pending ? "…" : "")]]
        : []
    ),
    [next ? m.score : m.final, total],
    ...(next ? [[m.maximum, maximum]] : []),
  ]
    .map((row) => row.join("\t"))
    .join("\n")
  return (
    <section
      data-tool="bowling-score-calculator"
      className="grid min-w-0 gap-4 rounded-xl border bg-card p-3 wrap-anywhere sm:gap-5 sm:p-5"
    >
      <div
        role="status"
        className="grid grid-cols-2 items-end gap-3 sm:grid-cols-3"
      >
        <div className="col-span-2 font-semibold sm:col-span-1 sm:self-center sm:text-xl">
          {current}
        </div>
        <div className="grid gap-1 last:col-span-2 last:text-end sm:text-end">
          <span className="text-sm text-muted-foreground">
            {next ? m.score : m.final}
          </span>
          <strong className="text-3xl tabular-nums">{total}</strong>
        </div>
        {next && (
          <div className="grid gap-1 text-end">
            <span className="text-sm text-muted-foreground">{m.maximum}</span>
            <span className="text-3xl tabular-nums">{maximum}</span>
          </div>
        )}
      </div>
      <ol
        className="grid grid-cols-5 gap-1 tabular-nums sm:gap-2 lg:grid-cols-10"
        dir="ltr"
      >
        {frames.map(({ marks, total, pending }, i) => (
          <li
            key={i}
            aria-current={next?.frame === i + 1 ? "step" : undefined}
            className="grid min-w-0 gap-1 overflow-hidden rounded-lg border text-center aria-[current=step]:border-primary aria-[current=step]:ring-1 aria-[current=step]:ring-primary"
          >
            <div className="bg-muted py-1 text-xs font-medium text-muted-foreground in-aria-[current=step]:bg-primary in-aria-[current=step]:text-primary-foreground">
              <span className="sr-only">{m.frame} </span>
              {i + 1}
            </div>
            <div className="flex h-6 items-center justify-center gap-1 text-sm font-medium sm:gap-2 sm:text-base">
              <span aria-hidden="true">{marks.join(" ")}</span>
              <span className="sr-only">
                {marks.map((mark) => labels[mark] ?? mark).join(", ")}
              </span>
            </div>
            <div className="mx-1 min-h-8 border-t py-1 font-semibold">
              {pending ? (
                <span title={m.pending}>
                  <span aria-hidden="true">…</span>
                  <span className="sr-only">{m.pending}</span>
                </span>
              ) : (
                total
              )}
            </div>
          </li>
        ))}
      </ol>
      <fieldset className="grid min-w-0 gap-2" disabled={!saved || !next}>
        <legend className="mb-2 font-medium">{m.pins}</legend>
        <div
          className="grid grid-cols-6 gap-1.5 sm:grid-cols-12 sm:gap-2"
          dir="ltr"
        >
          {Array.from({ length: 11 }, (_, n) => {
            const spare = n === next?.pins && !next.fresh
            const mark = spare ? "/" : n === 10 ? "X" : ""
            const label = n === 0 ? m.miss : labels[mark]
            return (
              <Button
                key={n}
                ref={n === next?.pins ? focusTarget : undefined}
                type="button"
                disabled={next && n > next.pins}
                variant={n === next?.pins ? "default" : "outline"}
                aria-label={label ? n + " · " + label : undefined}
                className={
                  "h-12 touch-manipulation px-0 text-lg tabular-nums disabled:opacity-35" +
                  (n === 10 ? " col-span-2" : "")
                }
                onClick={(event) => {
                  if (event.detail === 0) keyboardRoll.current = n
                  update([...rolls, n])
                }}
              >
                {n}
                {mark && " " + mark}
              </Button>
            )
          })}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span>
          <bdi>X</bdi> {m.strike}
        </span>
        <span>
          <bdi>/</bdi> {m.spare}
        </span>
        <span>– {m.miss}</span>
        <span>… {m.pending}</span>
      </div>
      <div className="flex flex-wrap gap-2 border-t pt-4">
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          ref={!next ? focusTarget : undefined}
          disabled={!rolls.length}
          onClick={() => update(rolls.slice(0, -1))}
        >
          <Undo2 aria-hidden="true" />
          {m.undo}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          disabled={!rolls.length && !previous.length}
          onClick={() => update(previous, rolls)}
        >
          <RotateCcw aria-hidden="true" />
          {previous.length ? m.restore : m.reset}
        </Button>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!rolls.length}
          className="min-h-11 sm:ms-auto"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
      {unavailable && (
        <p role="alert" className="text-sm text-muted-foreground">
          {m.noStorage}
        </p>
      )}
    </section>
  )
}
