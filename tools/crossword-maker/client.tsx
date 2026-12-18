import {
  useEffect,
  useState,
  useRef,
  useId,
  useMemo,
  type CSSProperties,
} from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser, Printer } from "@workspace/ui/icons"
import { read, type Grid } from "./core/cross"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english

function Sheet({
  grid,
  reverse,
  title,
  answers,
  m,
}: {
  grid: Grid
  reverse: boolean
  title: string
  answers: boolean
  m: Messages
}) {
  return (
    <div className="cross-sheet">
      <h2 dir="auto">
        {title}
        {answers && (
          <>
            {" "}
            · <bdi>{m.key}</bdi>
          </>
        )}
      </h2>
      <div
        className="cross-scroll"
        dir={reverse ? "rtl" : "ltr"}
        role="region"
        aria-label={answers ? m.key : m.puzzle}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
        tabIndex={grid.width >= 7 ? 0 : undefined}
      >
        <div
          className="cross-grid"
          style={
            {
              "--cols": grid.width,
              "--span": Math.max(grid.width, grid.height),
            } as CSSProperties
          }
        >
          {grid.cells.map(({ letter, number }, i) => (
            <div key={i} className={letter ? "cross-cell" : undefined}>
              {number > 0 && <small>{number}</small>}
              {answers && letter && <bdi>{letter}</bdi>}
            </div>
          ))}
        </div>
      </div>
      <div className="cross-clues">
        {[false, true].map((down) => (
          <div key={String(down)}>
            <h3>{down ? m.down : m.across}</h3>
            <ol>
              {grid.clues
                .filter((c) => c.down === down)
                .map((c) => (
                  <li key={c.number} value={c.number}>
                    <span>{c.number}.</span>
                    <bdi>{c.clue}</bdi>
                  </li>
                ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  )
}
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
export default function CrosswordMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [showAnswers, setShowAnswers] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState(m.sample)
  const [title, setTitle] = useState("")
  const [include, setInclude] = useState(true)
  const [paper, setPaper] = useState("A4")
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const { grid, reverse, error, line } = useMemo(
    () => (ready ? read(text, lang) : {}),
    [ready, text, lang]
  )
  function edit(value: string) {
    setShowAnswers(false)
    setText(value)
  }
  const blank = !text.trim()
  const sheet = (answers: boolean) =>
    grid && (
      <Sheet
        grid={grid}
        reverse={reverse}
        m={m}
        title={title.trim() || m.defaultTitle}
        answers={answers}
      />
    )
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 text-sm font-medium"
      >
        <label className="grid gap-1.5">
          {m.title}
          <Input
            dir="auto"
            className="h-11 font-normal md:text-base"
            maxLength={32}
            placeholder={m.defaultTitle}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <label htmlFor={id}>{m.words}</label>
          <Button
            size="sm"
            className="h-auto min-h-10 whitespace-normal"
            variant="ghost"
            onClick={() => {
              edit(blank ? m.sample : "")
              editor.current!.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          ref={editor}
          id={id}
          dir="auto"
          className="field-sizing-fixed h-64 font-normal md:text-base"
          value={text}
          aria-invalid={!!error}
          aria-describedby={id + "-info"}
          onChange={(e) => edit(e.target.value)}
        />
        <div
          id={id + "-info"}
          className="grid gap-1 font-normal text-muted-foreground"
        >
          <p>{m.hint}</p>
          <p aria-live="polite" className="text-destructive">
            {error &&
              (line
                ? m[error].replace("{line}", line.toLocaleString(lang))
                : m[error])}
          </p>
        </div>
        <label className="grid gap-1.5">
          {m.paper}
          <select
            className={selectClass}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <label className="flex min-h-10 items-center gap-2">
          <input
            type="checkbox"
            checked={include}
            onChange={(e) => setInclude(e.target.checked)}
            className="size-5 shrink-0 accent-primary"
          />
          {m.include}
        </label>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-3 sm:p-5">
        {grid ? (
          <>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[false, true].map((show) => (
                <Button
                  key={String(show)}
                  variant={show === showAnswers ? "outline" : "ghost"}
                  aria-pressed={show === showAnswers}
                  className="h-auto min-h-10 whitespace-normal"
                  onClick={() => setShowAnswers(show)}
                >
                  {show ? m.key : m.puzzle}
                </Button>
              ))}
              <Button
                className="h-auto min-h-11 whitespace-normal"
                onClick={() => window.print()}
              >
                <Printer />
                {m.print}
              </Button>
            </div>
            {sheet(showAnswers)}
          </>
        ) : (
          <p className="py-10 text-center text-muted-foreground">
            {error ? "—" : m.empty}
          </p>
        )}
      </section>
      {ready &&
        createPortal(
          <div className="cross-print" data-size={paper}>
            {sheet(false)}
            {include && sheet(true)}
          </div>,
          document.body
        )}
    </div>
  )
}
