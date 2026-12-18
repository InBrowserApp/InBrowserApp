import { useState, useId, useRef, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/truth"
import type english from "./messages/en.json"
export type Messages = typeof english
const symbols = {
  not: "¬",
  and: "∧",
  xor: "⊕",
  or: "∨",
  implies: "→",
  iff: "↔",
  open: "(",
  close: ")",
}
const example = "(P → Q) ↔ (¬P ∨ Q)"
const action = "min-h-10 h-auto max-w-full whitespace-normal"

function FormulaError({ message }: { message: string }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 500)
    return () => window.clearTimeout(timer)
  }, [])
  return (
    <p aria-live="polite" className="text-destructive">
      {visible && message}
    </p>
  )
}

export default function TruthTableGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [text, setText] = useState(example)
  const [steps, setSteps] = useState(true)
  const result = calculate(text, steps)
  const data = result && "rows" in result ? result : null
  const error =
    result && "error" in result
      ? m[result.error].replace("{n}", result.position.toLocaleString(lang))
      : null
  const copy = data
    ? [[...data.headers, m.result + " · " + data.formula], ...data.rows]
        .map((row) => row.join("\t"))
        .join("\n")
    : ""
  function insert(symbol: string) {
    const el = input.current!
    el.focus()
    el.setRangeText(symbol, el.selectionStart!, el.selectionEnd!, "end")
    setText(el.value)
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-1">
          <Label htmlFor={id}>{m.formula}</Label>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setText(text.trim() ? "" : example)
              input.current?.focus()
            }}
          >
            {text.trim() ? (
              <>
                <Eraser />
                {m.clear}
              </>
            ) : (
              <>
                <BookOpen />
                {m.example}
              </>
            )}
          </Button>
        </div>
        <Input
          ref={input}
          id={id}
          dir="ltr"
          autoComplete="off"
          spellCheck={false}
          className="h-12 font-mono text-lg md:text-lg"
          value={text}
          aria-invalid={!!error}
          aria-describedby={id + "hint"}
          onChange={(e) =>
            setText(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
          }
        />
        <div className="flex flex-wrap gap-2" dir="ltr">
          {Object.entries(symbols).map(([key, symbol]) => (
            <Button
              key={key}
              aria-label={m[key as keyof typeof symbols]}
              title={m[key as keyof typeof symbols]}
              variant="outline"
              className="h-11 w-12 text-lg"
              onClick={() => insert(symbol)}
            >
              {symbol}
            </Button>
          ))}
        </div>
        <div
          id={id + "hint"}
          className="grid gap-1 text-sm text-muted-foreground"
        >
          {m.hint}
          {error && <FormulaError key={text} message={error} />}
        </div>
      </fieldset>
      {data && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.table}</h2>
            <ToolCopyButton
              key={copy}
              value={copy}
              disabled={!ready}
              className={action}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p
              role="status"
              className="flex flex-wrap items-baseline gap-x-3 gap-y-1"
            >
              <strong>{m[data.kind]}</strong>
              <span className="text-sm text-muted-foreground">
                {m.count
                  .replace("{true}", data.count.toLocaleString(lang))
                  .replace("{total}", data.rows.length.toLocaleString(lang))}
              </span>
            </p>
            <label className="flex min-h-10 items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-primary"
                checked={data.hasSteps && steps}
                onChange={(e) => setSteps(e.target.checked)}
                disabled={!ready || !data.hasSteps}
              />
              {m.steps}
            </label>
          </div>
          <div
            className="max-h-96 overflow-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
            dir="ltr"
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling across wide truth tables.
            tabIndex={0}
            role="region"
            aria-label={m.table}
          >
            <table
              className="w-full border-separate border-spacing-0 text-center text-sm tabular-nums"
              aria-label={m.table}
            >
              <thead className="sticky top-0 z-10 bg-muted">
                <tr>
                  {data.headers.map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="min-w-8 border-b px-1.5 py-3 sm:min-w-12 sm:px-3"
                    >
                      <span className="mx-auto block w-max max-w-56">{h}</span>
                    </th>
                  ))}
                  <th
                    scope="col"
                    className="sticky right-0 max-w-40 border-b border-l bg-secondary px-1.5 py-3 shadow-[-4px_0_5px_-4px_rgb(0_0_0/0.3)] sm:px-3"
                  >
                    <bdi className="mx-auto block w-max max-w-32">
                      {m.result}
                    </bdi>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.rows.map((row, i) => (
                  <tr key={i} className="hover:bg-muted/50">
                    {row.map((n, j) => (
                      <td
                        key={j}
                        className={
                          j === row.length - 1
                            ? "sticky right-0 border-l bg-secondary px-1.5 py-2 font-bold shadow-[-4px_0_5px_-4px_rgb(0_0_0/0.3)] sm:px-3"
                            : "px-1.5 py-2 sm:px-3"
                        }
                      >
                        {n}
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
