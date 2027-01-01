import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/twr"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { opening: "1000", rows: "1100 900\n1900 -400\n1650 0" }
const blank = { opening: "", rows: "" }
const details = ["ending", "net", "gain"] as const
const columns = ["line", "return", "start", "value", "flow"] as const
export default function TimeWeightedReturnCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const { openingError, problem, result } = calculate(
    input.opening,
    input.rows,
    lang
  )
  const empty = !input.opening.trim() && !input.rows.trim()
  const error =
    problem &&
    m[problem.kind].replace("{line}", problem.line.toLocaleString(lang))
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const entries = useRef<HTMLTextAreaElement>(null)
  function selectLine(line: number) {
    const field = entries.current!
    const lines = field.value.split("\n")
    const start = lines.slice(0, line - 1).join("\n").length + Number(line > 1)
    field.focus()
    field.setSelectionRange(start, start + lines[line - 1]!.length)
    const height = parseFloat(getComputedStyle(field).lineHeight)
    field.scrollTop = (line - 0.5) * height - field.clientHeight / 2
    field.scrollLeft = 0
  }
  const copy = result
    ? [
        ...(["rate", ...details] as const).map((k) => m[k] + "\t" + result[k]),
        m.basis,
        "",
        columns.map((k) => m[k]).join("\t"),
        ...result.periods.map((row) => columns.map((k) => row[k]).join("\t")),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id + "opening"} className="font-medium">
            {m.opening}
          </label>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Input
          id={id + "opening"}
          ref={first}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 font-mono md:text-base"
          value={input.opening}
          onChange={(e) => setInput({ ...input, opening: e.target.value })}
          aria-invalid={!!openingError}
          aria-describedby={openingError ? id + "openError" : undefined}
        />
        {openingError && (
          <p
            role="alert"
            id={id + "openError"}
            className="text-sm text-destructive"
          >
            {m.openingError}
          </p>
        )}
        <label htmlFor={id} className="text-sm font-medium">
          {m.rows}
        </label>
        <Textarea
          ref={entries}
          wrap="off"
          id={id}
          dir="ltr"
          className="field-sizing-fixed h-32 font-mono text-base leading-7"
          spellCheck={false}
          value={input.rows}
          placeholder={example.rows}
          onChange={(e) => setInput({ ...input, rows: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={id + (error ? "error" : "hint")}
        />
        {problem && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {problem.line ? (
              <button
                type="button"
                className="min-h-11 cursor-pointer text-start underline underline-offset-4"
                onClick={() => selectLine(problem.line)}
              >
                {error}
              </button>
            ) : (
              error
            )}
          </p>
        )}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.rate}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        <div role="status" className="grid min-w-0 gap-2">
          <strong
            dir="ltr"
            className={
              "text-start tabular-nums rtl:text-right " +
              (result && result.rate.length > 14
                ? "text-base sm:text-xl"
                : "text-3xl")
            }
          >
            {result?.rate ?? "—"}
          </strong>
          {!error && !openingError && (
            <p className="text-sm text-muted-foreground">
              {result ? m.basis : m.empty}
            </p>
          )}
        </div>
        {result && (
          <dl className="grid gap-4 border-t pt-4">
            {details.map((k) => (
              <div
                key={k}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <dt className="text-sm">{m[k]}</dt>
                <dd className="font-semibold tabular-nums" dir="ltr">
                  {result[k]}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>
      {result && (
        <section className="grid min-w-0 gap-3 md:col-span-2">
          <h2 className="font-medium">{m.breakdown}</h2>
          <div
            role="region"
            aria-label={m.breakdown}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling through long statements.
            tabIndex={0}
            className="max-h-80 overflow-auto rounded-xl border focus-visible:ring-2"
          >
            <table className="w-full text-sm tabular-nums">
              <thead className="sticky top-0 bg-muted">
                <tr>
                  {columns.map((k) => (
                    <th
                      key={k}
                      scope="col"
                      className="min-w-20 px-3 py-3 text-end font-medium"
                    >
                      {m[k]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {result.periods.map((row) => (
                  <tr key={row.line}>
                    {columns.map((k) => (
                      <td
                        key={k}
                        className="px-3 py-3 text-end whitespace-nowrap"
                      >
                        <bdi dir="ltr">{row[k]}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  )
}
