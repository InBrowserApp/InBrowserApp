import { StandingsTable } from "./standings-table"
import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { standings, csv, type Scores } from "./core/table"
import type english from "./messages/en.json"
export type Messages = typeof english

const example: Scores = {
  "0-1": ["3", "1"],
  "0-2": ["0", "0"],
  "1-3": ["2", "1"],
  "2-3": ["1", "0"],
}
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function LeagueTable({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [count, setCount] = useState(4)
  const [names, setNames] = useState<Record<number, string>>({})
  const [scores, setScores] = useState<Scores>({})
  const [undo, setUndo] = useState<Scores>()
  const number = new Intl.NumberFormat(lang)
  const defaults = Array.from({ length: count }, (_, i) =>
    m.defaultName.replace("{number}", number.format(i + 1))
  )
  const teams = defaults.map((name, i) => {
    const input = names[i]?.trim() ?? ""
    return /[^\s\u2800\p{Cc}\p{Default_Ignorable_Code_Point}]/u.test(input)
      ? input
      : name
  })
  const normalized = teams.map((name) =>
    name
      .replace(/[\u2800\p{Cc}\p{Default_Ignorable_Code_Point}]/gu, "")
      .trim()
      .normalize()
      .toLocaleLowerCase(lang)
  )
  const duplicate = new Set(normalized).size < count
  const { rows, matches, done } = standings(count, scores, lang)
  const pending = matches.some((match) => match.issue)
  const visibleCount = matches.filter(({ key }) => scores[key]).length
  const total = matches.length
  const backToTable = count > 4 && (
    <a className="text-sm underline lg:hidden" href={"#" + id + "table"}>
      {m.table} ↑
    </a>
  )
  function download() {
    downloadBlob(
      new Blob(["\uFEFF", csv(rows, teams, m)], {
        type: "text/csv;charset=utf-8",
      }),
      "standings.csv"
    )
  }
  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid gap-3 rounded-xl border p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="flex items-center gap-3 font-medium">
            {m.size}
            <select
              className="min-h-11 rounded-md border bg-background px-3"
              value={count}
              onChange={(event) => {
                setCount(Number(event.target.value))
                setUndo(undefined)
              }}
            >
              {Array.from({ length: 11 }, (_, i) => (
                <option key={i} value={i + 2}>
                  {number.format(i + 2)}
                </option>
              ))}
            </select>
          </label>
          {undo ? (
            <Button
              variant="outline"
              className={action}
              onClick={() => {
                setScores(undo)
                setUndo(undefined)
              }}
            >
              {m.undo}
            </Button>
          ) : visibleCount > 0 ? (
            <Button
              variant="outline"
              className={action}
              onClick={() => {
                setUndo(scores)
                const next = { ...scores }
                for (const match of matches) delete next[match.key]
                setScores(next)
              }}
            >
              {m.clear}
            </Button>
          ) : (
            count === 4 && (
              <Button
                variant="outline"
                className={action}
                onClick={() => setScores({ ...scores, ...example })}
              >
                {m.example}
              </Button>
            )
          )}
        </div>
        <details>
          <summary className="cursor-pointer text-sm font-medium">
            {m.names}
          </summary>
          <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
            {defaults.map((name, i) => (
              <Input
                key={i}
                dir="auto"
                className="min-h-11"
                aria-label={name}
                placeholder={name}
                value={names[i] ?? ""}
                onChange={(event) =>
                  setNames({ ...names, [i]: event.target.value })
                }
              />
            ))}
          </div>
        </details>
        {duplicate && (
          <p role="alert" className="text-sm text-destructive">
            {m.duplicate}
          </p>
        )}
        {Object.keys(scores).length > visibleCount && (
          <p className="text-sm text-muted-foreground">{m.resize}</p>
        )}
      </div>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <section
          id={id + "scores"}
          className={panel + " order-last scroll-mt-4 lg:order-first"}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold">{m.matches}</h2>
            {backToTable}
          </div>
          <div className="grid gap-3">
            {matches.map(({ a, b, key, score, issue, invalid }) => {
              function field(side: 0 | 1) {
                const team = teams[side === 0 ? a : b]!
                const opponent = teams[side === 0 ? b : a]!
                return (
                  <Input
                    className="min-h-11 px-1 text-center tabular-nums"
                    inputMode="numeric"
                    dir="ltr"
                    aria-label={m.score
                      .replace("{team}", () => team)
                      .replace("{opponent}", () => opponent)}
                    aria-invalid={invalid?.[side]}
                    aria-describedby={invalid?.[side] ? id + key : undefined}
                    placeholder="–"
                    value={score[side]}
                    onChange={(event) => {
                      const next: [string, string] = [...score]
                      next[side] = event.target.value
                      const updated = { ...scores, [key]: next }
                      if (!next.some(Boolean)) delete updated[key]
                      setScores(updated)
                      setUndo(undefined)
                    }}
                  />
                )
              }
              return (
                <div key={key}>
                  <div className="grid grid-cols-[minmax(0,1fr)_2.75rem_auto_2.75rem_minmax(0,1fr)] items-center gap-1.5 text-sm sm:gap-2">
                    <bdi className="text-end">{teams[a]}</bdi>
                    {field(0)}
                    <span aria-hidden="true">–</span>
                    {field(1)}
                    <bdi>{teams[b]}</bdi>
                  </div>
                  {issue && (
                    <p
                      id={id + key}
                      className="mt-1 text-center text-xs text-destructive"
                    >
                      {m[issue]}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
          {backToTable}
        </section>
        <section
          id={id + "table"}
          className={panel + " scroll-mt-4 lg:sticky lg:top-4"}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">{m.table}</h2>
            <p role="status" className="text-sm text-muted-foreground">
              {m.progress
                .replace("{done}", number.format(done))
                .replace("{total}", number.format(total))}
            </p>
          </div>
          {count > 4 && (
            <a
              className="text-sm underline lg:hidden"
              href={"#" + id + "scores"}
            >
              {m.matches} ↓
            </a>
          )}
          <StandingsTable
            rows={rows}
            teams={teams}
            done={done}
            number={number}
            m={m}
          />
          <p className="text-sm text-muted-foreground">{m.rules}</p>
          {pending && <p className="text-sm text-destructive">{m.pending}</p>}
          <Button
            className={action + " justify-self-start"}
            disabled={!done || pending || duplicate}
            onClick={download}
          >
            <Download aria-hidden="true" />
            {m.download}
          </Button>
        </section>
      </div>
    </div>
  )
}
