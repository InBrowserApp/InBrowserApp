import { memo, useEffect, useState, useRef, useId } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Printer,
  Shuffle,
} from "@workspace/ui/icons"
import { makeCards, maxCards, readItems, type Card } from "./core/cards"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english

const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const Grid = memo(function Grid({
  card,
  freeLabel,
}: {
  card: Card
  freeLabel: string
}) {
  const size = Math.sqrt(card.length)
  return (
    <table className="bingo-grid">
      <tbody>
        {Array.from({ length: size }, (_, i) => (
          <tr key={i}>
            {card.slice(i * size, i * size + size).map((item, j) => (
              <td key={j}>
                {item === null ? (
                  <span role="img" aria-label={freeLabel} className="text-2xl">
                    ★
                  </span>
                ) : (
                  <bdi>{item}</bdi>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
})
type Settings = {
  items: string[]
  needed: number
  free: boolean
  count: number
  title: string
  paper: string
  lang: string
  m: Messages
}
function Preview({
  items,
  needed,
  free,
  count,
  title,
  paper,
  lang,
  m,
}: Settings) {
  const [cards, setCards] = useState(() => makeCards(items, needed, free))
  const [shuffles, setShuffles] = useState(0)
  const [page, setPage] = useState(0)
  const index = Math.min(page, count - 1)
  const progress = (i: number) =>
    m.progress
      .replace("{current}", (i + 1).toLocaleString(lang))
      .replace("{total}", count.toLocaleString(lang))
  return (
    <>
      <div className="flex min-w-0 items-center justify-between gap-2">
        <Button
          variant="outline"
          size="icon"
          className="size-11"
          aria-label={m.previous}
          disabled={!index}
          onClick={() => setPage(index - 1)}
        >
          <ChevronLeft className="rtl:rotate-180" />
        </Button>
        <p aria-live="polite" className="text-center text-sm font-medium">
          {progress(index)}
        </p>
        <Button
          variant="outline"
          size="icon"
          className="size-11"
          aria-label={m.next}
          disabled={index === count - 1}
          onClick={() => setPage(index + 1)}
        >
          <ChevronRight className="rtl:rotate-180" />
        </Button>
      </div>
      <h2 dir="auto" className="text-center text-xl font-bold">
        {title}
      </h2>
      <Grid card={cards[index]!} freeLabel={m.free} />
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          className="h-auto min-h-11 whitespace-normal"
          variant="outline"
          onClick={() => {
            setCards(makeCards(items, needed, free))
            setShuffles((n) => n + 1)
            setPage(0)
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
      <p className="text-center text-sm text-muted-foreground">{m.note}</p>
      {createPortal(
        <div className="bingo-print" data-size={paper}>
          {cards.slice(0, count).map((card, i) => (
            <div key={i} className="bingo-page">
              <h2 dir="auto">{title}</h2>
              <Grid card={card} freeLabel={m.free} />
              <p>{progress(i)}</p>
            </div>
          ))}
        </div>,
        document.body
      )}
    </>
  )
}
export default function BingoCardGenerator({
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
  const [size, setSize] = useState(3)
  const [free, setFree] = useState(true)
  const [count, setCount] = useState(10)
  const [paper, setPaper] = useState("A4")
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const needed = size * size - Number(free)
  const parsed = readItems(text)
  const items = parsed.items ?? []
  const issue =
    parsed.error === "tooLong"
      ? m.tooLong.replace("{line}", parsed.line.toLocaleString(lang))
      : parsed.error
        ? m.tooMany
        : items.length < needed
          ? m.needed
              .replace("{min}", needed.toLocaleString(lang))
              .replace("{count}", items.length.toLocaleString(lang))
          : ""
  const blank = !parsed.error && items.length === 0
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
            maxLength={40}
            placeholder={m.bingo}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <label htmlFor={id}>{m.items}</label>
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
          className="field-sizing-fixed h-44 font-normal md:text-base"
          value={text}
          aria-invalid={!!issue && !blank}
          aria-describedby={id + "-info"}
          onChange={(e) => setText(e.target.value)}
        />
        <div
          id={id + "-info"}
          className="grid gap-1 font-normal text-muted-foreground"
        >
          <p>{m.hint}</p>
          {issue && (
            <p role="status" className={blank ? "" : "text-destructive"}>
              {issue}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <label className="grid min-w-0 content-end gap-1.5">
            {m.grid}
            <select
              className={selectClass}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
            >
              <option value="3">3 × 3</option>
              <option value="5">5 × 5</option>
            </select>
          </label>
          <label className="grid min-w-0 content-end gap-1.5">
            {m.count}
            <select
              className={selectClass}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            >
              {Array.from({ length: maxCards }, (_, i) => (
                <option key={i} value={i + 1}>
                  {(i + 1).toLocaleString(lang)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="flex min-h-9 items-center gap-2">
          <input
            type="checkbox"
            className="size-5 accent-primary"
            checked={free}
            onChange={(e) => setFree(e.target.checked)}
          />
          {m.free}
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
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-3 sm:p-5">
        {ready && !issue ? (
          <Preview
            key={JSON.stringify([items, needed])}
            items={items}
            needed={needed}
            free={free}
            count={count}
            paper={paper}
            title={title.trim() || m.bingo}
            m={m}
            lang={lang}
          />
        ) : (
          <p className="py-10 text-center text-muted-foreground">{m.preview}</p>
        )}
      </section>
    </div>
  )
}
