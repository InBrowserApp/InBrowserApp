import { useEffect, useId, useRef, useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { schedule } from "./core/schedule"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const fields = [
  "duration",
  "earlyStart",
  "earlyFinish",
  "lateStart",
  "lateFinish",
  "total",
  "free",
] as const

export default function CriticalPathCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState(m.sample)
  const [index, setIndex] = useState(0n)
  const [failed, setFailed] = useState(false)
  const result = schedule(text, lang)
  const empty = result.kind === "empty"
  const invalid = !empty && result.kind !== "valid"
  function change(value: string) {
    setText(value)
    setIndex(0n)
    setFailed(false)
  }
  const fmt = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 3,
    useGrouping: false,
  })
  const time = (ticks: number) => fmt.format(ticks / 1000)
  const input = (
    <div className={card}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label htmlFor={id}>{m.tasks}</Label>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            change(empty ? m.sample : "")
            area.current!.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <Textarea
        id={id}
        value={text}
        ref={area}
        aria-invalid={invalid}
        aria-describedby={id + "hint" + (invalid ? " " + id + "error" : "")}
        onChange={(e) => change(e.target.value)}
        spellCheck={false}
        className="field-sizing-fixed min-h-44 font-mono text-base [unicode-bidi:plaintext] sm:text-sm"
      />
      <p id={id + "hint"} className="text-sm text-muted-foreground">
        {m.hint}
      </p>
    </div>
  )
  function output() {
    if (result.kind !== "valid") {
      const message = m[result.kind]
        .replace("{line}", String(result.line))
        .replace("{name}", () => result.name!)
      return (
        <p
          id={id + "error"}
          role={invalid ? "alert" : "status"}
          className={
            card + (invalid ? " text-destructive" : " text-muted-foreground")
          }
        >
          {message}
        </p>
      )
    }
    const headers = [
      m.task,
      m.predecessors,
      ...fields.map((key) => m[key]),
      m.critical,
    ]
    const rows = result.tasks.map((task) => [
      task.name,
      task.predecessors.join(", "),
      ...fields.map((key) => task[key] / 1000),
      task.total === 0 ? m.yes : m.no,
    ])
    const copy = [headers, ...rows]
      .map((row) =>
        row.map((v) => (typeof v === "number" ? fmt.format(v) : v)).join("\t")
      )
      .join("\n")
    function download() {
      try {
        downloadBlob(
          new Blob(["\uFEFF", writeCsv(headers, rows)], {
            type: "text/csv;charset=utf-8",
          }),
          "critical-path.csv"
        )
        setFailed(false)
      } catch {
        setFailed(true)
      }
    }
    const count = fmt.format(result.paths)
    return (
      <>
        <section className={card}>
          <dl
            aria-live="polite"
            className="grid grid-cols-2 gap-4 border-b pb-4"
          >
            <div>
              <dt className="text-sm text-muted-foreground">{m.finish}</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums">
                {time(result.finish)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">{m.pathCount}</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums">
                {count}
              </dd>
            </div>
          </dl>
          <h2 className="font-medium">{m.path}</h2>
          <div aria-live="polite" className="grid min-w-0 gap-3">
            <ol className="flex min-w-0 flex-wrap items-center gap-2">
              {result.pathAt(index).map((name, i) => (
                <li key={name} className="flex min-w-0 items-center gap-2">
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="text-muted-foreground rtl:rotate-180"
                    >
                      →
                    </span>
                  )}
                  <bdi className="min-w-0 rounded-md bg-muted px-2.5 py-1.5 text-sm font-medium">
                    {name}
                  </bdi>
                </li>
              ))}
            </ol>
            {result.paths > 1n && (
              <p className="text-sm text-muted-foreground">
                {m.position
                  .replace("{index}", fmt.format(index + 1n))
                  .replace("{count}", count)}
              </p>
            )}
          </div>
          {result.paths > 1n && (
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={!index}
                onClick={() => setIndex(index - 1n)}
              >
                {m.previous}
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={index === result.paths - 1n}
                onClick={() => setIndex(index + 1n)}
              >
                {m.next}
              </Button>
            </div>
          )}
          <p className="text-sm text-muted-foreground">{m.units}</p>
        </section>
        <section className={card + " lg:col-span-2"}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-medium">{m.schedule}</h2>
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                value={copy}
                key={copy}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.copyFailed}
              />
              <Button size="sm" onClick={download}>
                <Download />
                {m.download}
              </Button>
            </div>
          </div>
          {failed && (
            <p role="alert" className="text-sm text-destructive">
              {m.failed}
            </p>
          )}
          <p className="text-sm text-muted-foreground">{m.note}</p>
          <table
            className="block w-full table-fixed text-sm tabular-nums lg:table"
            aria-label={m.schedule}
          >
            <thead className="hidden bg-muted text-end lg:table-header-group">
              <tr>
                <th
                  scope="col"
                  className="w-1/5 px-2 py-3 text-start font-medium"
                >
                  {m.task}
                </th>
                {fields.map((k) => (
                  <th
                    key={k}
                    scope="col"
                    className="px-2 py-3 text-end font-medium"
                  >
                    {m[k]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="block divide-y lg:table-row-group">
              {result.tasks.map((task) => (
                <tr
                  key={task.name}
                  className="grid grid-cols-2 gap-3 py-4 sm:grid-cols-4 lg:table-row"
                >
                  <th
                    scope="row"
                    className="text-start font-medium lg:px-2 lg:py-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <bdi>{task.name}</bdi>
                      {task.total === 0 && (
                        <span className="rounded bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
                          {m.critical}
                        </span>
                      )}
                    </div>
                  </th>
                  {fields.map((key) => (
                    <td key={key} className="lg:px-2 lg:py-3 lg:text-end">
                      <span className="block text-xs text-muted-foreground lg:hidden">
                        {m[key]}
                      </span>
                      <bdi>{time(task[key])}</bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      {input}
      {output()}
    </fieldset>
  )
}
