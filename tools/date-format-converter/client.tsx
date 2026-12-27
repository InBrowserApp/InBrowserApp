import { useEffect, useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  convert,
  splitRows,
  normalizeInput,
  formats,
  orders,
  type Order,
  type Format,
} from "./core/dates"
import type english from "./messages/en.json"
export type Messages = typeof english
const sample = "29/02/2024\n15/03/2025\n\n31/12/2026"
const examples = {
  auto: sample,
  dmy: sample,
  mdy: "02/29/2024\n03/15/2025\n\n12/31/2026",
  ymd: "2024-02-29\n2025-03-15\n\n2026-12-31",
}
const area =
  "h-40 resize-none font-mono leading-6 [field-sizing:fixed] md:h-52 md:text-base"
const select =
  "h-11 w-full min-w-0 rounded-md border bg-background px-3 text-base dark:scheme-dark"
const bar = "flex min-h-10 flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function DateFormatConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const target = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [draft, setDraft] = useState<string | null>(null)
  const [order, setOrder] = useState<Order>("auto")
  const example = examples[order]
  const input = draft ?? example
  const [format, setFormat] = useState<Format>("YYYY-MM-DD")
  const [rejected, setRejected] = useState(false)
  const result = convert(input, order, format, lang)
  const error =
    rejected || result.error === "limit"
      ? m.limit
      : result.error
        ? m[result.error].replace("{line}", result.line.toLocaleString(lang))
        : ""
  const output = rejected ? "" : (result.output ?? "")
  useEffect(() => {
    target.current!.scrollTop = source.current!.scrollTop
  }, [output])
  const empty = !input.trim()
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
    >
      <p id={id + "hint"} className="text-sm text-muted-foreground">
        {m.hint}
      </p>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <div className="grid min-w-0 content-start gap-2 md:row-span-3 md:grid-rows-subgrid">
          <label className="grid content-end gap-2 text-sm font-medium">
            {m.order}
            <select
              className={select}
              value={order}
              onChange={(e) => setOrder(e.target.value as Order)}
            >
              {orders.map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </label>
          <div className={bar}>
            <Label htmlFor={id}>{m.input}</Label>
            <Button
              variant="ghost"
              className={action}
              onClick={() => {
                flushSync(() => {
                  setRejected(false)
                  setDraft(empty ? null : "")
                })
                source.current?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <div className="grid min-w-0 content-start gap-2">
            <Textarea
              ref={source}
              id={id}
              dir="ltr"
              autoComplete="off"
              spellCheck={false}
              wrap="off"
              className={area}
              value={input}
              placeholder={example}
              aria-invalid={!!error}
              aria-describedby={id + "hint" + (error ? " " + id + "error" : "")}
              onFocus={(e) => {
                if (draft === null) e.currentTarget.select()
              }}
              onScroll={(e) => {
                target.current!.scrollTop = e.currentTarget.scrollTop
              }}
              onPaste={(e) => {
                const { selectionStart, selectionEnd } = e.currentTarget
                const over = !splitRows(
                  input.slice(0, selectionStart) +
                    e.clipboardData.getData("text/plain") +
                    input.slice(selectionEnd)
                )
                setRejected(over)
                if (over) e.preventDefault()
              }}
              onChange={(e) => {
                setRejected(false)
                const field = e.currentTarget
                const text = normalizeInput(field.value)
                if (text !== field.value) {
                  // Keep the caret after the inserted digit even in the middle of a date.
                  const caret = normalizeInput(
                    field.value.slice(0, field.selectionStart)
                  ).length
                  field.value = text
                  field.setSelectionRange(caret, caret)
                }
                setDraft(text)
              }}
            />
            {error && (
              <p
                id={id + "error"}
                role="alert"
                className="text-sm text-destructive"
              >
                {error}
              </p>
            )}
          </div>
        </div>
        <div className="grid min-w-0 content-start gap-2 md:row-span-3 md:grid-rows-subgrid">
          <label className="grid content-end gap-2 text-sm font-medium">
            {m.format}
            <select
              className={select}
              value={format}
              onChange={(e) => setFormat(e.target.value as Format)}
            >
              {formats.map((k) => (
                <option key={k} value={k}>
                  {k === "long" ? m.long : k}
                </option>
              ))}
            </select>
          </label>
          <div className={bar}>
            <Label htmlFor={id + "out"}>{m.output}</Label>
            <ToolCopyButton
              key={output}
              value={output}
              className={action}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <Textarea
            id={id + "out"}
            ref={target}
            dir={format === "long" ? "auto" : "ltr"}
            className={area + " bg-muted/40"}
            spellCheck={false}
            wrap="off"
            readOnly
            value={output}
            onScroll={(e) => {
              if (output && source.current)
                source.current.scrollTop = e.currentTarget.scrollTop
            }}
          />
        </div>
      </div>
      <div className={bar}>
        <span className="text-sm text-muted-foreground" role="status">
          {output &&
            m.count.replace("{count}", result.count!.toLocaleString(lang))}
        </span>
        <Button
          variant="outline"
          className={action}
          disabled={!output}
          onClick={() =>
            downloadBlob(
              new Blob([output], { type: "text/plain;charset=utf-8" }),
              "dates.txt"
            )
          }
        >
          <Download />
          {m.download}
        </Button>
      </div>
    </fieldset>
  )
}
