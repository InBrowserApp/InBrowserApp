import { Fragment, useEffect, useState, useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Eraser, Undo2 } from "@workspace/ui/icons"
import { initial, restore, scorecard, type Round } from "./core/round"
import type english from "./messages/en.json"
export type Messages = typeof english

const storageKey = "tools:golf-scorecard"
const control =
  "h-11 min-w-0 rounded-md border border-input bg-background font-normal text-base dark:scheme-dark"
const action = "min-h-11 h-auto max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"

export default function GolfScorecard({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [state, set] = useState<Round>()
  const [previous, remember] = useState<Round["scores"]>()
  const [storageFailed, warn] = useState(false)
  const error = useId()
  useEffect(() => {
    try {
      set(restore(sessionStorage.getItem(storageKey)))
    } catch {
      warn(true)
      set(initial)
    }
  }, [])
  useEffect(() => {
    if (state && !storageFailed)
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(state))
      } catch {
        warn(true)
      }
  }, [state, storageFailed])

  const round = state ?? initial
  function edit(patch: Partial<Round>) {
    remember(undefined)
    set({ ...round, ...patch })
  }
  const { players, rows, invalid, num, label, names, value, totals, copy } =
    scorecard(round, lang, m)
  return (
    <fieldset
      disabled={!state}
      className="grid min-w-0 grid-cols-1 gap-4 text-sm [overflow-wrap:anywhere]"
    >
      <div className={bar}>
        <div className="flex flex-wrap gap-3">
          {(["holes", "players"] as const).map((key) => (
            <label key={key} className="flex items-center gap-2 font-medium">
              {m[key]}
              <select
                className={control + " px-3"}
                value={round[key]}
                onChange={(e) => edit({ [key]: Number(e.target.value) })}
              >
                {(key === "holes" ? [9, 18] : [1, 2, 3, 4]).map((n) => (
                  <option key={n} value={n}>
                    {num(n)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {previous ? (
            <Button
              className={action}
              variant="outline"
              onClick={() => edit({ scores: previous })}
            >
              <Undo2 />
              {m.undo}
            </Button>
          ) : (
            <Button
              className={action}
              variant="ghost"
              disabled={!round.scores.some((r) => r.some(Boolean))}
              onClick={() => {
                remember(round.scores)
                set({ ...round, scores: initial.scores })
              }}
            >
              <Eraser />
              {m.clear}
            </Button>
          )}
          <ToolCopyButton
            variant="default"
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
      </div>
      {storageFailed && <p role="status">{m.storage}</p>}
      <div className="rounded-xl border bg-card p-2 sm:px-4">
        <table className="w-full table-fixed text-center tabular-nums">
          <thead>
            <tr>
              {[m.player, m.played, m.total, m.relative].map((v, i) => (
                <th
                  key={v}
                  scope="col"
                  className={
                    "px-1 py-2 font-medium " +
                    (i === 0 ? "w-[38%] text-start" : "")
                  }
                >
                  {v}
                </th>
              ))}
            </tr>
          </thead>
          <tbody aria-live="polite">
            {players.map((p, i) => (
              <tr key={i} className="border-t">
                <th scope="row" className="py-2 font-normal">
                  <Input
                    className="h-11 min-w-0 px-2 md:text-base"
                    aria-label={label(i)}
                    placeholder={label(i)}
                    autoComplete="off"
                    maxLength={32}
                    dir="auto"
                    value={round.names[i]}
                    onChange={(e) =>
                      edit({
                        names: round.names.map((v, j) =>
                          i === j ? e.target.value : v
                        ),
                      })
                    }
                  />
                </th>
                {totals[i]!.map((v, j) => (
                  <td
                    key={j}
                    className={j === 0 ? "" : "text-base font-semibold"}
                  >
                    <bdi dir="ltr">{v}</bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-1">
        <h2 className="text-base font-semibold">{m.scores}</h2>
        <p className="text-muted-foreground">{m.hint}</p>
      </div>
      {invalid && (
        <p className="text-destructive" id={error} role="alert">
          {m.invalid}
        </p>
      )}
      <div className="rounded-xl border">
        <table
          aria-label={m.scores}
          className="w-full table-fixed text-center tabular-nums"
        >
          <thead className="sticky top-0 z-10 bg-muted">
            <tr>
              <th
                scope="col"
                className="w-12 rounded-ss-xl py-3 text-xs font-medium sm:w-20 sm:text-sm"
              >
                {m.hole}
              </th>
              <th scope="col" className="w-12 font-medium sm:w-24">
                {m.par}
              </th>
              {names.map((v, i) => (
                <th
                  key={i}
                  scope="col"
                  className="px-1 font-medium last:rounded-se-xl"
                >
                  <div className="line-clamp-2" title={v}>
                    <bdi>{v}</bdi>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const hole = m.hole + " " + num(i + 1)
              const half = i === 8 ? "front" : "back"
              return (
                <Fragment key={i}>
                  <tr className="border-t">
                    <th scope="row" className="font-medium">
                      {num(i + 1)}
                    </th>
                    <td className="p-0.5 sm:p-1">
                      <select
                        className={control + " w-full text-center"}
                        aria-label={hole + " · " + m.par}
                        value={round.pars[i]}
                        onChange={(e) =>
                          edit({
                            pars: round.pars.map((n, k) =>
                              i === k ? Number(e.target.value) : n
                            ),
                          })
                        }
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <option key={n} value={n}>
                            {num(n)}
                          </option>
                        ))}
                      </select>
                    </td>
                    {row.map((v, j) => (
                      <td key={j} className="p-0.5 sm:p-1">
                        <Input
                          className="h-11 min-w-0 px-0.5 text-center md:text-base"
                          dir="ltr"
                          autoComplete="off"
                          inputMode="numeric"
                          maxLength={32}
                          aria-label={hole + " · " + names[j]}
                          aria-invalid={Number.isNaN(v)}
                          aria-describedby={Number.isNaN(v) ? error : undefined}
                          value={round.scores[i]![j]}
                          onChange={(e) =>
                            edit({
                              scores: round.scores.map((r, k) =>
                                i === k
                                  ? r.map((a, l) =>
                                      l === j ? e.target.value : a
                                    )
                                  : r
                              ),
                            })
                          }
                        />
                      </td>
                    ))}
                  </tr>
                  {(i + 1) % 9 === 0 && (
                    <tr className="border-t bg-muted/50 font-semibold">
                      <th scope="row" colSpan={2} className="py-3">
                        {m[half]}
                      </th>
                      {players.map((p, j) => (
                        <td key={j}>{value(p[half])}</td>
                      ))}
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>
    </fieldset>
  )
}
