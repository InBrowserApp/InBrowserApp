import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import { choices, layout } from "./core/layout"
import type english from "./messages/en.json"
import "./sheet.css"

export type Messages = typeof english
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark"

export default function AnswerSheetGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [questions, setQuestions] = useState("50")
  const [options, setOptions] = useState("ABCD")
  const [title, setTitle] = useState("")
  const [paper, setPaper] = useState("a4")
  const [duplicate, setDuplicate] = useState(false)
  const page = layout(questions, duplicate)
  const canDuplicate = page?.canDuplicate

  const heading = title.trim() || m.sheet
  const length = Array.from(heading).length
  const tooLong = length > 80
  const sheet = page && !tooLong && (
    <div className="bubble-paper" data-paper={paper}>
      <div className="bubble-page">
        {Array.from({ length: page.two ? 2 : 1 }, (_, copy) => (
          <div className="bubble-copy" key={copy}>
            <div className="bubble-heading" data-long={length > 48} dir="auto">
              {heading}
            </div>
            <div className="bubble-fields">
              <span>{m.name}</span>
              <span>{m.date}</span>
            </div>
            <div
              className="bubble-items"
              dir="ltr"
              style={{
                gridTemplateColumns: `repeat(${page.columns},minmax(0,1fr))`,
                gridTemplateRows: `repeat(${page.rows},minmax(0,1fr))`,
                maxHeight: page.rows * 5.6 + "cqw",
              }}
            >
              {Array.from({ length: page.count }, (_, i) => {
                const row = (i % page.rows) + 1
                return (
                  <div
                    key={i}
                    className="bubble-row"
                    data-end={
                      row % 5 === 0 && row < page.rows && i + 1 < page.count
                    }
                  >
                    <strong>{i + 1}</strong>
                    {Array.from(options, (choice) => (
                      <span key={choice}>{choice}</span>
                    ))}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
  return (
    <div
      className="grid min-w-0 items-start gap-5 wrap-anywhere lg:grid-cols-[minmax(16rem,1fr)_minmax(0,1.7fr)]"
      data-tool="answer-sheet-generator"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-sm font-medium">
        <label className="grid gap-2">
          {m.title}
          <Input
            className="h-11 font-normal"
            value={title}
            aria-invalid={tooLong}
            aria-describedby={tooLong ? id + "title" : undefined}
            placeholder={m.sheet}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        {tooLong && (
          <p id={id + "title"} role="alert" className="text-destructive">
            {m.titleLimit}
          </p>
        )}
        <div className="grid grid-cols-2 gap-3">
          <label className="grid min-w-0 gap-2">
            {m.questions}
            <Input
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              value={questions}
              className="h-11 self-end font-normal"
              aria-invalid={!page}
              aria-describedby={!page ? id + "count" : undefined}
              onChange={(e) => setQuestions(e.target.value)}
            />
          </label>
          <label className="grid min-w-0 gap-2">
            {m.choices}
            <select
              dir="ltr"
              className={selectClass + " self-end"}
              value={options}
              onChange={(e) => setOptions(e.target.value)}
            >
              {choices.map((value) => (
                <option key={value} value={value}>
                  {value[0]}–{value.at(-1)}
                </option>
              ))}
            </select>
          </label>
        </div>
        {!page && (
          <p
            id={id + "count"}
            role={questions ? "alert" : undefined}
            className="text-destructive"
          >
            {m.invalid}
          </p>
        )}
        <label className="grid gap-2">
          {m.paper}
          <select
            className={selectClass}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option value="a4">A4</option>
            <option value="letter">{m.letter}</option>
          </select>
        </label>
        <div className="grid gap-1">
          <label className="flex min-h-8 items-center gap-2 has-disabled:text-muted-foreground">
            <input
              type="checkbox"
              disabled={!canDuplicate}
              aria-describedby={!canDuplicate ? id + "limit" : undefined}
              checked={page?.two ?? false}
              onChange={(e) => setDuplicate(e.target.checked)}
              className="size-4 shrink-0 accent-primary"
            />
            {m.two}
          </label>
          {!canDuplicate && (
            <p id={id + "limit"} className="font-normal text-muted-foreground">
              {m.limit}
            </p>
          )}
        </div>
        <Button
          className="h-auto min-h-11 whitespace-normal"
          disabled={!sheet || !ready}
          onClick={() => window.print()}
        >
          <Printer aria-hidden="true" />
          {m.print}
        </Button>
        <p className="font-normal text-muted-foreground">{m.manual}</p>
      </div>
      {sheet && (
        <div className="min-w-0 rounded-xl border bg-muted/40 p-3 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
            {m.preview}
            <span className="text-muted-foreground">
              {paper === "a4" ? "A4" : m.letter}
            </span>
          </div>
          <div
            className="mx-auto max-w-xl shadow-sm"
            role="img"
            aria-label={m.preview}
          >
            {sheet}
          </div>
        </div>
      )}
      {ready &&
        sheet &&
        createPortal(
          <div className="bubble-print" data-paper={paper}>
            {sheet}
          </div>,
          document.body
        )}
    </div>
  )
}
