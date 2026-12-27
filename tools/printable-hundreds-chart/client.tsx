import { useEffect, useId, useState, type KeyboardEvent } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer, Shuffle } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./chart.css"

export type Messages = typeof english
const allNumbers = Array.from({ length: 121 }, (_, i) => i)
const ranges = [100, 99, 120]
const factors = Array.from({ length: 11 }, (_, i) => i + 2)
const control =
  "grid min-w-0 gap-1.5 text-sm font-medium [&_select]:h-11 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-3 [&_select]:text-base [&_select]:font-normal dark:[&_select]:scheme-dark"
const action = "h-auto min-h-11 whitespace-normal"
function range(end: number) {
  return end === 99 ? "0–99" : "1–" + end
}
function move(e: KeyboardEvent<HTMLButtonElement>, row: number, col: number) {
  if (e.altKey || e.ctrlKey || e.metaKey) return
  switch (e.key) {
    case "ArrowUp":
      row--
      break
    case "ArrowDown":
      row++
      break
    case "ArrowLeft":
      col--
      break
    case "ArrowRight":
      col++
      break
    case "Home":
      col = 0
      break
    case "End":
      col = 9
      break
    default:
      return
  }
  e.preventDefault()
  e.currentTarget
    .closest("table")
    ?.rows[row]?.cells[col]?.querySelector("button")
    ?.focus()
}

export default function PrintableHundredsChart({
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const multipleId = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [end, setEnd] = useState(100)
  const [factor, setFactor] = useState(0)
  const [hidden, setHidden] = useState(new Set<number>())
  const [active, setActive] = useState(0)
  const [paper, setPaper] = useState("A4")
  const [answers, setAnswers] = useState(false)
  const numbers = allNumbers.slice(end === 99 ? 0 : 1, end + 1)
  const count = numbers.filter((n) => hidden.has(n)).length
  function toggle(n: number) {
    const next = new Set(hidden)
    if (next.has(n)) next.delete(n)
    else next.add(n)
    setHidden(next)
  }
  function randomize() {
    const pool = [...numbers]
    const blanks = new Set<number>()
    for (let i = 0; i < 20; i++) {
      const index = Math.floor(Math.random() * pool.length)
      blanks.add(pool.splice(index, 1)[0]!)
    }
    setHidden(blanks)
  }
  function chart(mode: "screen" | "sheet" | "key") {
    const key = mode === "key"
    const screen = mode === "screen"
    return (
      <table dir="ltr" className={screen ? "hundreds-grid" : "hundreds-sheet"}>
        <caption className={screen ? "sr-only" : ""} dir="auto">
          {key ? m.key : m.title} <bdi dir="ltr">{range(end)}</bdi>
        </caption>
        <tbody>
          {Array.from({ length: numbers.length / 10 }, (_, r) => (
            <tr key={r}>
              {numbers.slice(r * 10, r * 10 + 10).map((n, c) => {
                const blank = hidden.has(n)
                const value = blank ? null : n
                const index = r * 10 + c
                const mark = factor !== 0 && n % factor === 0
                return (
                  <td key={n} data-multiple={mark}>
                    {screen ? (
                      <button
                        type="button"
                        tabIndex={active === index ? 0 : -1}
                        onFocus={() => setActive(index)}
                        onKeyDown={(e) => move(e, r, c)}
                        aria-describedby={
                          mark && !blank ? multipleId : undefined
                        }
                        aria-label={
                          blank
                            ? m.reveal
                                .replace("{row}", String(r + 1))
                                .replace("{col}", String(c + 1))
                            : m.hide.replace("{n}", String(n))
                        }
                        onClick={() => toggle(n)}
                      >
                        {value}
                      </button>
                    ) : key && blank ? (
                      <strong>{n}</strong>
                    ) : (
                      value
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-[minmax(15rem,1fr)_minmax(0,2fr)] md:grid-rows-[auto_1fr] md:gap-x-7"
    >
      <div className="grid min-w-0 gap-4">
        <div className="grid grid-cols-2 items-end gap-3 md:grid-cols-1">
          <label className={control}>
            {m.range}
            <select
              dir="ltr"
              value={end}
              onChange={(e) => {
                setEnd(Number(e.target.value))
                setActive(0)
              }}
            >
              {ranges.map((n) => (
                <option key={n} value={n}>
                  {range(n)}
                </option>
              ))}
            </select>
          </label>
          <label className={control}>
            {m.multiples}
            <select
              value={factor}
              onChange={(e) => setFactor(Number(e.target.value))}
            >
              <option value={0}>{m.none}</option>
              {factors.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className={action + " col-span-2"}
            onClick={randomize}
          >
            <Shuffle />
            {m.random}
          </Button>
          <Button
            variant="outline"
            className={action}
            onClick={() => setHidden(new Set(allNumbers))}
          >
            {m.blank}
          </Button>
          <Button
            variant="outline"
            className={action}
            onClick={() => setHidden(new Set())}
          >
            {m.show}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <div className="grid min-w-0 gap-2 md:col-start-2 md:row-span-2 md:row-start-1">
        <span hidden id={multipleId}>
          {m.multiple.replace("{n}", String(factor))}
        </span>
        <div className="overflow-hidden rounded-lg border">
          {chart("screen")}
        </div>
        <output className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
          {m.count}{" "}
          <span dir="ltr" className="font-medium text-foreground tabular-nums">
            {count} / {numbers.length}
          </span>
        </output>
      </div>
      <div className="grid min-w-0 gap-3 border-t pt-4">
        <label className={control}>
          {m.paper}
          <select value={paper} onChange={(e) => setPaper(e.target.value)}>
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-2 text-sm has-disabled:text-muted-foreground">
          <input
            className="size-5 shrink-0"
            type="checkbox"
            disabled={!count}
            checked={answers && count > 0}
            onChange={(e) => setAnswers(e.target.checked)}
          />
          {m.include}
        </label>
        <Button className={action} onClick={() => window.print()}>
          <Printer />
          {m.print}
        </Button>
      </div>
      {ready &&
        createPortal(
          <div className="hundreds-pages" data-size={paper}>
            {chart("sheet")}
            {answers && count > 0 && chart("key")}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
