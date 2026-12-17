import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { read, solve } from "./core/solve"
import type english from "./messages/en.json"

export type Messages = typeof english

const examples = {
  2: [
    ["1", "1", "7"],
    ["2", "3", "18"],
  ],
  3: [
    ["1", "1", "1", "6"],
    ["2", "-1", "1", "3"],
    ["1", "2", "-1", "2"],
  ],
}

export default function LinearSystemSolver({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [size, setSize] = useState<2 | 3>(2)
  const [systems, setSystems] = useState(examples)
  const cells = systems[size]
  const values = cells.map((row) => row.map((cell) => read(cell, lang)))
  const invalid = values.some((row) => row.includes("invalid"))
  const empty = values.every((row) => row.every((cell) => cell === null))
  const result = values.every((row) =>
    row.every((cell) => cell !== null && cell !== "invalid")
  )
    ? solve(values)
    : null
  const copy = result
    ? [
        m[result.kind],
        ...result.lines,
        ...(result.kind === "infinite" ? [m.parameters] : []),
      ].join("\n")
    : ""
  function update(rows: string[][]) {
    setSystems({ ...systems, [size]: rows })
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.equations}</span>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              update(
                empty ? examples[size] : cells.map((row) => row.map(() => ""))
              )
              first.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="group"
          aria-label={m.size}
          className="grid grid-cols-2 rounded-xl bg-muted p-1"
        >
          {([2, 3] as const).map((n) => (
            <Button
              key={n}
              className="h-10"
              aria-pressed={n === size}
              variant={n === size ? "outline" : "ghost"}
              onClick={() => setSize(n)}
            >
              {n} × {n}
            </Button>
          ))}
        </div>
        <div dir="ltr" className="grid min-w-0 gap-2">
          {cells.map((row, i) => (
            <div key={i} className="flex min-w-0 items-center gap-0.5 sm:gap-2">
              {row.map((cell, j) => {
                const name = (j === size ? m.constant : m.coefficient)
                  .replace("{row}", (i + 1).toLocaleString(lang))
                  .replace("{variable}", "xyz"[j]!)
                return (
                  <div key={j} className="contents">
                    {j > 0 && (
                      <span aria-hidden="true">{j === size ? "=" : "+"}</span>
                    )}
                    <Input
                      ref={i === 0 && j === 0 ? first : undefined}
                      className="h-11 min-w-0 flex-1 px-0.5 text-center text-ellipsis tabular-nums focus:text-clip sm:px-1 md:text-base"
                      autoComplete="off"
                      aria-label={name}
                      aria-invalid={values[i]![j] === "invalid"}
                      aria-describedby={id}
                      value={cell}
                      title={cell}
                      onChange={(e) => {
                        const next = cells.slice()
                        next[i] = row.slice()
                        next[i]![j] = e.currentTarget.value
                        update(next)
                      }}
                    />
                    {j < size && <i aria-hidden="true">{"xyz"[j]}</i>}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
        <p
          id={id}
          role={invalid ? "alert" : undefined}
          className={
            invalid
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {invalid ? m.invalid : m.hint}
        </p>
      </div>
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium">{m.solution}</span>
          <ToolCopyButton
            key={copy}
            size="icon-sm"
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-2">
          {result ? (
            <>
              <span className="text-sm text-muted-foreground">
                {m[result.kind]}
              </span>
              {result.lines.map((line) => (
                <bdi
                  key={line}
                  dir="ltr"
                  className="text-2xl font-semibold tabular-nums"
                >
                  {line}
                </bdi>
              ))}
              {result.kind !== "unique" && (
                <p className="text-sm">
                  {result.kind === "none" ? m.contradiction : m.parameters}
                </p>
              )}
            </>
          ) : (
            <span className="text-sm text-muted-foreground">
              {invalid ? "—" : m.incomplete}
            </span>
          )}
        </div>
      </div>
      {result && (
        <details className="min-w-0 rounded-xl border bg-card px-4 md:col-span-2">
          <summary className="cursor-pointer py-4 font-medium">
            {m.steps}
          </summary>
          <ol className="grid gap-4 pb-4">
            {result.steps.map(({ operation, matrix }, i) => (
              <li
                key={i}
                className="grid min-w-0 items-center gap-2 border-t pt-4 sm:grid-cols-2"
              >
                {operation ? (
                  <bdi dir="ltr" className="font-medium tabular-nums">
                    {operation}
                  </bdi>
                ) : (
                  m.start
                )}
                <table
                  dir="ltr"
                  className="w-full table-fixed text-center text-sm tabular-nums"
                >
                  <tbody>
                    {matrix.map((row, j) => (
                      <tr key={j}>
                        {row.map((value, k) => (
                          <td
                            key={k}
                            className="px-1 py-1 last:border-l last:bg-muted"
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  )
}
