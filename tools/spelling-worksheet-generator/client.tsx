import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  BookOpen,
  Eraser,
  ChevronLeft,
  ChevronRight,
  Printer,
} from "@workspace/ui/icons"
import { readWords } from "./core/words"
import type english from "./messages/en.json"
import "./sheet.css"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "mt-1.5 h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function SpellingWorksheetGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [text, setText] = useState("")
  const [paper, setPaper] = useState("a4")
  const [rows, setRows] = useState(10)
  const [columns, setColumns] = useState(2)
  const [practice, setPractice] = useState(true)
  const [page, setPage] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const data = useMemo(
    () => (ready ? readWords(text, practice) : undefined),
    [ready, text, practice]
  )
  const error =
    data?.error && m[data.error].replace("{line}", String(data.line))
  const words = data?.words
  const count = words?.length || rows
  const pages = Math.ceil(count / rows)
  const index = Math.min(page, pages - 1)
  function edit(value: string) {
    setText(value)
    setPage(0)
  }
  function sheet(i: number) {
    const start = i * rows
    const attempts = Array.from(
      { length: practice ? columns : 1 },
      (_, j) => j + 1
    )
    return (
      <div className="spw-sheet" data-paper={paper}>
        <div className="spw-top">
          <strong>{practice ? m.practice : m.test}</strong>
          <span dir="ltr">
            {i + 1} / {pages}
          </span>
        </div>
        <div className="spw-details">
          <span>{m.name}</span>
          <span>{m.date}</span>
        </div>
        {practice && (
          <div className="spw-line spw-head">
            <span />
            <b>{m.word}</b>
            {attempts.map((j) => (
              <span key={j}>{j}</span>
            ))}
          </div>
        )}
        <div
          className="spw-body"
          style={{ gridTemplateRows: `repeat(${rows},minmax(0,1fr))` }}
        >
          {Array.from({ length: Math.min(rows, count - start) }, (_, j) => {
            const word = words?.[start + j]
            return (
              <div key={j} className="spw-line">
                <span>{start + j + 1}</span>
                {practice && (
                  <b>
                    <bdi style={word && { fontSize: word.size + "cqw" }}>
                      {word?.text}
                    </bdi>
                  </b>
                )}
                {attempts.map((k) => (
                  <span key={k} />
                ))}
              </div>
            )
          })}
        </div>
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-[1.12fr_1fr]"
    >
      <div className="grid min-w-0 gap-3 text-sm font-medium">
        <label htmlFor={id}>{m.list}</label>
        <p id={id + "hint"} className="font-normal text-muted-foreground">
          {m.hint}
        </p>
        <Textarea
          id={id}
          dir="auto"
          className="field-sizing-fixed h-48 text-base md:text-base"
          value={text}
          onChange={(e) => edit(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={id + (error ? "error" : "hint")}
          spellCheck={false}
        />
        {error && (
          <p role="alert" className="text-destructive" id={id + "error"}>
            {error}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="secondary"
            onClick={() => edit(m.sample)}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={!text}
            onClick={() => edit("")}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-2 items-end gap-3">
          <label className="col-span-2">
            {m.layout}
            <select
              className={select}
              value={practice ? "practice" : "test"}
              onChange={(e) => setPractice(e.target.value === "practice")}
            >
              <option value="practice">{m.practice}</option>
              <option value="test">{m.test}</option>
            </select>
          </label>
          <label>
            {m.rows}
            <select
              className={select}
              value={rows}
              onChange={(e) => {
                setRows(Number(e.target.value))
                setPage(0)
              }}
            >
              {[10, 15, 20].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          {practice && (
            <label>
              {m.columns}
              <select
                className={select}
                value={columns}
                onChange={(e) => setColumns(Number(e.target.value))}
              >
                {[1, 2, 3].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          )}
          <label className={practice ? "col-span-2" : ""}>
            {m.paper}
            <select
              className={select}
              value={paper}
              onChange={(e) => setPaper(e.target.value)}
            >
              <option value="a4">A4</option>
              <option value="letter">{m.letter}</option>
            </select>
          </label>
        </div>
        <Button
          className={action}
          disabled={!words}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="font-normal text-muted-foreground">{m.tip}</p>
      </div>
      <div className="grid min-w-0 gap-3">
        <div className="flex min-h-11 items-center justify-between gap-2">
          <p className="text-sm font-medium" aria-live="polite">
            {words &&
              m.count
                .replace("{index}", String(index + 1))
                .replace("{total}", String(pages))}
          </p>
          {pages > 1 && (
            <div className="flex gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={m.previous}
                disabled={!index}
                onClick={() => setPage(index - 1)}
              >
                <ChevronLeft className="rtl:rotate-180" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={m.next}
                disabled={index === pages - 1}
                onClick={() => setPage(index + 1)}
              >
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </div>
          )}
        </div>
        {words && (
          <div className="rounded-lg border bg-muted p-3">{sheet(index)}</div>
        )}
      </div>
      {ready &&
        createPortal(
          <div className="spw-print" aria-hidden="true" data-paper={paper}>
            {error ? (
              <p className="p-[15mm] text-black">{error}</p>
            ) : (
              Array.from({ length: pages }, (_, i) => (
                <div key={i}>{sheet(i)}</div>
              ))
            )}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
