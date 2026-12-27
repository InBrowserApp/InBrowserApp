import { Fragment, useId } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { normalize, type Hole, type score } from "./core/score"
import type { Messages } from "./client"
const field =
  "h-10 w-full min-w-0 px-0.5 text-center text-base tabular-nums md:text-base"
export const shown = (n: number | undefined) => n ?? "–"
export const signed = (n: number | undefined) =>
  n && n > 0 ? "+" + n : shown(n)

export function ScoreTable({
  start,
  messages: m,
  holes,
  result,
  edit,
}: {
  start: number
  messages: Messages
  holes: Hole[]
  result: ReturnType<typeof score>
  edit: (i: number, change: Partial<Hole>) => void
}) {
  const id = useId()
  const { rows, total, needsIndex, adjusted } = result
  const title = start === 0 ? m.front : m.back
  const points = rows
    .slice(start, start + 9)
    .reduce((sum, r) => sum + (r.points ?? 0), 0)
  return (
    <div className="min-w-0 rounded-xl border p-2 sm:p-3">
      <table className="w-full table-fixed text-center text-sm tabular-nums">
        <caption className="pb-2 text-start font-semibold">
          {title}
          {total !== undefined && (
            <>
              {" "}
              · {points} {m.pointsShort}
            </>
          )}
        </caption>
        <thead className="text-muted-foreground">
          <tr className="[&_th]:pb-2 [&_th]:font-medium">
            <th className="w-[9%]" aria-label={m.hole}>
              #
            </th>
            <th>{m.par}</th>
            {needsIndex && (
              <th title={m.index} aria-label={m.index}>
                SI
              </th>
            )}
            {adjusted && (
              <th className="w-[10%]" title={m.strokes} aria-label={m.strokes}>
                H
              </th>
            )}
            <th aria-label={m.gross}>{m.grossShort}</th>
            <th aria-label={m.net}>{m.netShort}</th>
            <th aria-label={m.points}>{m.pointsShort}</th>
          </tr>
        </thead>
        <tbody>
          {holes.slice(start, start + 9).map((hole, j) => {
            const i = start + j
            const row = rows[i]!
            const label = (name: string) =>
              m.hole + " " + (i + 1) + " · " + name
            function input(key: "index" | "gross", invalid: boolean) {
              return (
                <Input
                  aria-label={label(m[key])}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? id + i + key : undefined}
                  dir="ltr"
                  inputMode="numeric"
                  autoComplete="off"
                  value={hole[key]}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) =>
                    edit(i, { [key]: normalize(e.target.value) })
                  }
                  className={field}
                />
              )
            }
            return (
              <Fragment key={i}>
                <tr className="border-t [&_td]:px-0.5 [&_td]:py-1">
                  <th scope="row" className="font-medium">
                    {i + 1}
                  </th>
                  <td>
                    <select
                      className={
                        field +
                        " rounded-md border border-input bg-background dark:scheme-dark"
                      }
                      aria-label={label(m.par)}
                      value={hole.par}
                      onChange={(e) => edit(i, { par: Number(e.target.value) })}
                    >
                      {[2, 3, 4, 5, 6].map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </td>
                  {needsIndex && <td>{input("index", row.indexError)}</td>}
                  {adjusted && (
                    <td dir="ltr" className="text-muted-foreground">
                      {signed(row.strokes)}
                    </td>
                  )}
                  <td>{input("gross", row.scoreError)}</td>
                  <td dir="ltr" title={row.pickup ? m.pickup : undefined}>
                    {shown(row.net)}
                  </td>
                  <td className="bg-muted/60 font-semibold">
                    {shown(row.points)}
                  </td>
                </tr>
                {(row.indexError || row.scoreError) && (
                  <tr>
                    <td
                      colSpan={5 + Number(needsIndex) + Number(adjusted)}
                      className="pb-2 text-start text-destructive"
                    >
                      {row.indexError && (
                        <p role="alert" id={id + i + "index"}>
                          {m.indexError.replace("{max}", String(holes.length))}
                        </p>
                      )}
                      {row.scoreError && (
                        <p role="alert" id={id + i + "gross"}>
                          {m.scoreError}
                        </p>
                      )}
                    </td>
                  </tr>
                )}
              </Fragment>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
