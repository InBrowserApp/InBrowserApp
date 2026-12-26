import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./sheet.css"

export type Messages = typeof english
const templates = {
  meeting: ["name", "organization", "signature"],
  visitor: ["name", "visiting", "arrival", "departure"],
  event: ["name", "email", "phone"],
} as const
type Template = keyof typeof templates
const perPage = 20
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark"

export default function SignInSheetGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [template, setTemplate] = useState<Template>("meeting")
  const [title, setTitle] = useState("")
  const [labels, setLabels] = useState(() => templates.meeting.map((k) => m[k]))
  const [rows, setRows] = useState("20")
  const [paper, setPaper] = useState("a4")
  const [current, setCurrent] = useState(0)

  const count = Number(rows)
  const validCount = Number.isInteger(count) && count >= 1 && count <= 200
  const pages = Math.ceil(count / perPage)
  const heading = title.trim() || m.sheet
  const titleLength = Array.from(heading).length
  const tooLong = labels.map((label) => Array.from(label.trim()).length > 24)
  const valid = validCount && titleLength <= 60 && !tooLong.includes(true)
  function page(index: number) {
    const start = index * perPage
    return (
      <div key={index} className="signin-page">
        <div className="signin-title" data-long={titleLength > 36} dir="auto">
          {heading}
        </div>
        <div className="signin-info">
          <span>{m.date}</span>
          <bdi dir="ltr">
            {index + 1} / {pages}
          </bdi>
        </div>
        <table>
          <thead>
            <tr>
              <th>#</th>
              {labels.map((text, i) => (
                <th key={i} dir="auto">
                  {text.trim()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from(
              { length: Math.min(perPage, count - start) },
              (_, i) => (
                <tr key={i}>
                  <th scope="row">{start + i + 1}</th>
                  {labels.map((_, j) => (
                    <td key={j} />
                  ))}
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    )
  }
  return (
    <div
      data-tool="sign-in-sheet-generator"
      className="grid min-w-0 items-start gap-5 wrap-anywhere md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-sm font-medium sm:p-5">
        <label className="grid min-w-0 gap-2">
          {m.template}
          <select
            className={selectClass}
            value={template}
            onChange={(e) => {
              const choice = e.target.value as Template
              setTemplate(choice)
              setLabels(templates[choice].map((k) => m[k]))
            }}
          >
            {Object.keys(templates).map((k) => (
              <option key={k} value={k}>
                {m[k as Template]}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-2">
          {m.title}
          <Input
            dir="auto"
            className="h-11 font-normal md:text-base"
            placeholder={m.sheet}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-invalid={titleLength > 60}
            aria-describedby={titleLength > 60 ? id + "title" : undefined}
          />
        </label>
        {titleLength > 60 && (
          <p role="alert" id={id + "title"} className="text-destructive">
            {m.longTitle}
          </p>
        )}
        <fieldset className="min-w-0">
          <legend className="mb-2">{m.columns}</legend>
          <div className="grid gap-2">
            {labels.map((label, i) => (
              <label className="flex items-center gap-2" key={i}>
                <span
                  aria-hidden="true"
                  className="w-4 text-center text-muted-foreground"
                >
                  {i + 1}
                </span>
                <Input
                  aria-label={m.column.replace("{number}", String(i + 1))}
                  dir="auto"
                  className="h-11 min-w-0 font-normal md:text-base"
                  value={label}
                  onChange={(e) =>
                    setLabels(
                      labels.map((text, j) => (i === j ? e.target.value : text))
                    )
                  }
                  aria-invalid={tooLong[i]}
                  aria-describedby={tooLong[i] ? id + "columns" : undefined}
                />
              </label>
            ))}
          </div>
        </fieldset>
        {tooLong.includes(true) && (
          <p role="alert" id={id + "columns"} className="text-destructive">
            {m.longColumn}
          </p>
        )}
        <div className="grid grid-cols-2 items-end gap-3">
          <label className="grid min-w-0 gap-2">
            {m.rows}
            <Input
              type="number"
              inputMode="numeric"
              className="h-11 font-normal md:text-base"
              min={1}
              max={200}
              value={rows}
              aria-invalid={!validCount}
              aria-describedby={!validCount ? id + "rows" : undefined}
              onChange={(e) => {
                setRows(e.target.value)
                setCurrent(0)
              }}
            />
          </label>
          <label className="grid min-w-0 gap-2">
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
        </div>
        {!validCount && (
          <p role="alert" className="text-destructive" id={id + "rows"}>
            {m.invalid}
          </p>
        )}
        <Button
          className="h-auto min-h-11 whitespace-normal"
          disabled={!ready || !valid}
          onClick={() => window.print()}
        >
          <Printer aria-hidden="true" />
          {m.print}
        </Button>
        <p className="font-normal text-muted-foreground">{m.hint}</p>
      </div>
      {valid && (
        <section
          aria-label={m.preview}
          className="min-w-0 rounded-xl border bg-muted/40 p-3 sm:p-4"
        >
          <div className="mb-3 flex min-h-10 flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold">{m.preview}</h2>
            {pages > 1 && (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={m.previous}
                  disabled={current === 0}
                  onClick={() => setCurrent(current - 1)}
                >
                  <ChevronLeft className="rtl:rotate-180" />
                </Button>
                <span role="status" dir="ltr" className="text-sm tabular-nums">
                  {current + 1} / {pages}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={m.next}
                  disabled={current === pages - 1}
                  onClick={() => setCurrent(current + 1)}
                >
                  <ChevronRight className="rtl:rotate-180" />
                </Button>
              </div>
            )}
          </div>
          <div className="signin-paper shadow-sm" data-paper={paper}>
            {page(current)}
          </div>
        </section>
      )}
      {ready &&
        valid &&
        createPortal(
          <div className="signin-print signin-paper" data-paper={paper}>
            {Array.from({ length: pages }, (_, i) => page(i))}
          </div>,
          document.body
        )}
    </div>
  )
}
