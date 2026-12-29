import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./frames.css"

export type Messages = typeof english
const control =
  "grid min-w-0 gap-1.5 text-sm font-medium [&_select]:h-11 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-3 [&_select]:text-base [&_select]:font-normal dark:[&_select]:scheme-dark"

function Frame({ n, offset }: { n: number; offset: number }) {
  return (
    <g transform={`translate(0 ${offset})`}>
      <path
        d="M0 0H100V40H0ZM0 20H100M20 0V40M40 0V40M60 0V40M80 0V40"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      {Array.from({ length: n }, (_, i) => (
        <circle
          key={i}
          cx={(i % 5) * 20 + 10}
          cy={i < 5 ? 10 : 30}
          r="7"
          fill="currentColor"
        />
      ))}
    </g>
  )
}
export default function TenFrameGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [double, setDouble] = useState(false)
  const [mode, setMode] = useState("blank")
  const [selectedNumber, setNumber] = useState(7)
  const [labels, setLabels] = useState(true)
  const [paper, setPaper] = useState("a4")
  const [page, setPage] = useState(0)
  const previous = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const set = mode === "set"
  const blank = mode === "blank"
  const max = double ? 20 : 10
  const number = Math.min(selectedNumber, max)
  const numbers = Array.from({ length: max + 1 }, (_, n) => n)
  const rows = set ? (double ? 4 : 6) : blank ? (double ? 2 : 3) : 1
  const columns = set ? 2 : 1
  const perPage = rows * columns
  const pages = set ? Math.ceil(numbers.length / perPage) : 1
  const show = !blank && labels
  const size =
    paper === "a4" ? ([210, 297] as const) : ([215.9, 279.4] as const)
  const fmt = (n: number) => n.toLocaleString(lang)
  function range(end: number) {
    const text = fmt(0) + "–" + fmt(end)
    return lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  }
  function sheet(index: number) {
    const height = 252 / rows
    const width = 180 / columns
    const frameHeight = double ? 88 : 40
    const cardHeight = frameHeight + (show ? 14 : 0)
    // Leave more space between blank pairs than between the two frames in a pair.
    const gap = blank && double ? 22 : 10
    const scale = Math.min((width - 12) / 100, (height - gap) / cardHeight)
    const cards = set
      ? numbers.slice(index * perPage, (index + 1) * perPage)
      : Array.from({ length: rows }, () => (blank ? 0 : number))
    return (
      <svg
        key={index}
        className="ten-frame-page"
        viewBox={`0 0 ${size[0]} ${size[1]}`}
        direction="ltr"
        role="img"
        aria-label={
          blank
            ? `${m.blank} · ${fmt(rows)} × ${double ? m.double : m.single}`
            : cards.map((n) => m.dots.replace("{n}", fmt(n))).join(", ")
        }
      >
        <g
          transform={`translate(${(size[0] - 180) / 2} ${(size[1] - 252) / 2})`}
        >
          {cards.map((n, i) => (
            <g
              key={i}
              transform={`translate(${(i % columns) * width} ${Math.floor(i / columns) * height})`}
            >
              {set && (
                <rect
                  width={width}
                  height={height}
                  stroke="#777"
                  strokeWidth=".25"
                  strokeDasharray="2 1"
                  strokeDashoffset="1"
                  fill="none"
                />
              )}
              <g
                transform={`translate(${width / 2} ${height / 2}) scale(${scale}) translate(-50 ${-cardHeight / 2})`}
              >
                <Frame n={Math.min(n, 10)} offset={0} />
                {double && <Frame n={Math.max(n - 10, 0)} offset={48} />}
                {show && (
                  <text
                    x="50"
                    y={double ? 100 : 52}
                    textAnchor="middle"
                    fontWeight="bold"
                    fontSize="11"
                    fill="currentColor"
                  >
                    {fmt(n)}
                  </text>
                )}
              </g>
            </g>
          ))}
        </g>
      </svg>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <fieldset
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
        disabled={!ready}
      >
        <label className={control}>
          {m.layout}
          <select
            value={double ? "double" : "single"}
            onChange={(e) => {
              setDouble(e.target.value === "double")
              setPage(0)
            }}
          >
            <option value="single">
              {m.single} · {range(10)}
            </option>
            <option value="double">
              {m.double} · {range(20)}
            </option>
          </select>
        </label>
        <label className={control}>
          {m.content}
          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value)
              setPage(0)
            }}
          >
            {(["blank", "one", "set"] as const).map((key) => (
              <option key={key} value={key}>
                {m[key]}
              </option>
            ))}
          </select>
        </label>
        {mode === "one" && (
          <label className={control}>
            {m.number}
            <select
              value={number}
              onChange={(e) => setNumber(Number(e.target.value))}
            >
              {numbers.map((n) => (
                <option key={n} value={n}>
                  {fmt(n)}
                </option>
              ))}
            </select>
          </label>
        )}
        {!blank && (
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              className="size-5 accent-primary"
              checked={labels}
              onChange={(e) => setLabels(e.target.checked)}
            />
            {m.labels}
          </label>
        )}
        <label className={control}>
          {m.paper}
          <select value={paper} onChange={(e) => setPaper(e.target.value)}>
            <option value="a4">A4</option>
            <option value="letter">{m.letter}</option>
          </select>
        </label>
        <Button
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </fieldset>
      <section className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
          {m.preview}
          {pages > 1 && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                ref={previous}
                aria-label={m.previous}
                disabled={!page}
                onClick={() => {
                  if (page - 1 === 0) next.current?.focus()
                  setPage(page - 1)
                }}
              >
                <ChevronLeft className="rtl:rotate-180" />
              </Button>
              <span aria-live="polite">
                {m.page
                  .replace("{page}", fmt(page + 1))
                  .replace("{pages}", fmt(pages))}
              </span>
              <Button
                variant="outline"
                size="icon"
                ref={next}
                aria-label={m.next}
                disabled={page === pages - 1}
                onClick={() => {
                  if (page + 1 === pages - 1) previous.current?.focus()
                  setPage(page + 1)
                }}
              >
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </div>
          )}
        </div>
        <div className="grid [grid-template-columns:minmax(0,23rem)] justify-center rounded-xl border bg-muted p-3">
          {sheet(page)}
        </div>
      </section>
      {ready &&
        createPortal(
          <div
            className="ten-frame-print"
            data-paper={paper}
            aria-hidden="true"
          >
            {Array.from({ length: pages }, (_, i) => sheet(i))}
          </div>,
          document.body
        )}
    </div>
  )
}
