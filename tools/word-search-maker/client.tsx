import { useEffect, useState, useRef, useId } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser, Printer, Shuffle } from "@workspace/ui/icons"
import { generate, readWords, size } from "./core/seek"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english

const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
type Settings = {
  words: string[][]
  all: boolean
  title: string
  include: boolean
  paper: string
  m: Messages
}
function Preview({ words, all, title, include, paper, m }: Settings) {
  const [puzzle, setPuzzle] = useState(() => generate(words, all))
  const [key, setKey] = useState(false)
  const [shuffles, setShuffles] = useState(0)
  function position(index: number) {
    return m.cell
      .replace("{row}", String(Math.floor(index / size) + 1))
      .replace("{column}", String((index % size) + 1))
  }
  function sheet(answers: boolean) {
    return (
      <div className="seek-sheet">
        <h2 dir="auto">
          {title}
          {answers && (
            <>
              {" "}
              · <bdi>{m.key}</bdi>
            </>
          )}
        </h2>
        <div className="seek-grid" dir="ltr">
          {puzzle.cells.map((c, i) => (
            <bdi key={i}>{c}</bdi>
          ))}
          {answers && (
            <svg
              viewBox="0 0 12 12"
              role="img"
              aria-label={puzzle.paths
                .map((path) =>
                  [
                    path.map((i) => puzzle.cells[i]).join(""),
                    position(path[0]!),
                    "→",
                    position(path.at(-1)!),
                  ].join(" ")
                )
                .join(". ")}
            >
              {puzzle.paths.map((path, i) => {
                const first = path[0]!,
                  last = path.at(-1)!
                return (
                  <line
                    key={i}
                    x1={(first % size) + 0.5}
                    x2={(last % size) + 0.5}
                    y1={Math.floor(first / size) + 0.5}
                    y2={Math.floor(last / size) + 0.5}
                    stroke="currentColor"
                    strokeWidth=".62"
                    strokeLinecap="round"
                  />
                )
              })}
            </svg>
          )}
        </div>
        <ul>
          {words.map((word) => (
            <li key={word.join("")}>
              <bdi>{word.join("")}</bdi>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {[false, true].map((show) => (
          <Button
            key={String(show)}
            variant={key === show ? "outline" : "ghost"}
            className="h-auto min-h-10 max-w-full whitespace-normal"
            aria-pressed={key === show}
            onClick={() => setKey(show)}
          >
            {show ? m.key : m.puzzle}
          </Button>
        ))}
      </div>
      {sheet(key)}
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          variant="outline"
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => {
            setPuzzle(generate(words, all))
            setShuffles(shuffles + 1)
          }}
        >
          <Shuffle />
          {m.shuffle}
        </Button>
        <Button
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      <div role="status" className="sr-only">
        {shuffles > 0 && <span key={shuffles}>{m.shuffled}</span>}
      </div>
      {createPortal(
        <div className="seek-print" data-size={paper}>
          {sheet(false)}
          {include && sheet(true)}
        </div>,
        document.body
      )}
    </>
  )
}
export default function WordSearchMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState(m.sample)
  const [title, setTitle] = useState("")
  const [all, setAll] = useState(false)
  const [include, setInclude] = useState(true)
  const [paper, setPaper] = useState("A4")
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const { words, error, line } = readWords(text, lang)
  const blank = words?.length === 0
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
            variant="ghost"
            onClick={() => {
              setText(blank ? m.sample : "")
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
          className="field-sizing-fixed h-56 font-normal md:text-base"
          value={text}
          aria-invalid={!!error}
          aria-describedby={id + "-info"}
          onChange={(e) => setText(e.target.value)}
        />
        <div
          id={id + "-info"}
          className="grid gap-1 font-normal text-muted-foreground"
        >
          <p>{m.hint}</p>
          {error && (
            <p role="status" className="text-destructive">
              {line
                ? m[error].replace("{line}", line.toLocaleString(lang))
                : m[error]}
            </p>
          )}
        </div>
        <label className="grid min-w-0 gap-1.5">
          {m.directions}
          <select
            className={selectClass}
            value={all ? "all" : "easy"}
            onChange={(e) => setAll(e.target.value === "all")}
          >
            <option value="easy">{m.easy}</option>
            <option value="all">{m.all}</option>
          </select>
        </label>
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
        {ready && words && !blank ? (
          <Preview
            key={JSON.stringify([words, all])}
            words={words}
            m={m}
            title={title.trim() || m.defaultTitle}
            paper={paper}
            include={include}
            all={all}
          />
        ) : (
          <p className="py-10 text-center text-muted-foreground">
            {error ? "—" : m.empty}
          </p>
        )}
      </section>
    </div>
  )
}
