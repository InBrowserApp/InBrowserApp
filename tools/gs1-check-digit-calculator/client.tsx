import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { formats, inspectCode, type Length } from "./core/gsdigit"

export type Messages = typeof import("./messages/en.json")
const examples = {
  8: "0234567",
  12: "08404412743",
  13: "400638133393",
  14: "0952123454321",
  18: "12345678901234567",
}
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const grid =
  "grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-2 gap-y-1 px-3 py-2 sm:grid-cols-[4rem_1fr_1fr]"

function parse(input: string, length: Length) {
  if (input.length > 20000) return null
  const lines = input
    .split("\n")
    .map((s, i) => ({ code: s.trim(), line: i + 1 }))
    .filter((r) => r.code)
  if (lines.length > 500) return null
  return lines.map(({ code, line }) => ({
    line,
    code,
    ...inspectCode(code, length),
  }))
}

export default function Gs1CheckDigitCalculator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const field = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [length, setLength] = useState<Length>(13)
  const [input, setInput] = useState(examples[13])
  const rows = parse(input, length)
  const invalid = rows?.some((row) => !row.completed)
  const copy =
    rows && !invalid ? rows.map((row) => row.completed).join("\n") : ""
  const blank = input.length === 0
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4"
      >
        <Label htmlFor={id + "format"}>{m.format}</Label>
        <select
          id={id + "format"}
          dir="ltr"
          className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm"
          value={length}
          onChange={(e) => setLength(Number(e.target.value) as Length)}
        >
          {Object.entries(formats).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <Label htmlFor={id}>{m.input}</Label>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setInput(blank ? examples[length] : "")
              field.current!.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={field}
          dir="ltr"
          spellCheck={false}
          autoComplete="off"
          value={input}
          onChange={(e) => setInput(e.currentTarget.value)}
          aria-invalid={!rows || invalid}
          aria-describedby={id + "hint"}
          className="min-h-24 resize-y font-mono text-base md:text-base"
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div role="status" className="text-sm text-destructive empty:hidden">
          {!rows ? m.limit : invalid ? m.fix : null}
        </div>
      </fieldset>
      {rows && rows.length > 0 && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">
              {m.results} ({rows.length})
            </h2>
            <ToolCopyButton
              key={copy}
              className={action}
              value={copy}
              disabled={!ready}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <div className="rounded-lg border text-sm">
            <div
              aria-hidden="true"
              className={
                grid + " hidden rounded-t-lg bg-muted font-medium sm:grid"
              }
            >
              <span>{m.line}</span>
              <span>{m.number}</span>
              <span>{m.status}</span>
            </div>
            <ol className="divide-y">
              {rows.map((row) => {
                const status =
                  row.status === "length"
                    ? m.length
                        .replace("{short}", String(length - 1))
                        .replace("{full}", String(length))
                    : row.status === "mismatch"
                      ? m.mismatch.replace("{digit}", row.digit)
                      : m[row.status]
                return (
                  <li key={row.line} className={grid}>
                    <span className="text-muted-foreground">
                      <span className="sr-only">{m.line} </span>
                      {row.line}
                    </span>
                    <bdi dir="ltr" className="font-mono text-sm sm:text-base">
                      {row.completed ? (
                        <>
                          {row.completed.slice(0, -1)}
                          <strong
                            title={m.digit}
                            className="rounded bg-muted px-0.5 text-lg"
                          >
                            {row.digit}
                          </strong>
                        </>
                      ) : (
                        row.code
                      )}
                    </bdi>
                    <span
                      className={
                        "col-start-2 sm:col-start-3 " +
                        (row.completed
                          ? "text-muted-foreground"
                          : "text-destructive")
                      }
                    >
                      {status}
                    </span>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      )}
    </div>
  )
}
