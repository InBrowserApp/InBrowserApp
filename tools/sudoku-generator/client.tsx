import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Printer, Shuffle } from "@workspace/ui/icons"
import { puzzle, worksheet } from "./core/sudoku"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english

function Grid({
  grid,
  title,
  answer,
  answerDigit,
}: {
  grid: string
  title: string
  answer: string | undefined
  answerDigit: string
}) {
  return (
    <table dir="ltr" className="sudoku-grid">
      <caption dir="auto">{title}</caption>
      <tbody>
        {Array.from({ length: 9 }, (_, r) => (
          <tr key={r}>
            {Array.from({ length: 9 }, (_, c) => {
              const i = r * 9 + c
              if (grid[i] !== "0") return <td key={c}>{grid[i]}</td>
              const digit = answer?.[i]
              return (
                <td
                  key={c}
                  aria-label={digit && answerDigit.replace("{digit}", digit)}
                >
                  {digit && <span>{digit}</span>}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function SudokuGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [sheet, setSheet] = useState<ReturnType<typeof worksheet>>([])
  const [number, setNumber] = useState(1)
  const [count, setCount] = useState(1)
  const [clues, setClues] = useState(40)
  const [show, setShow] = useState(false)
  const [include, setInclude] = useState(true)
  const [paper, setPaper] = useState("A4")
  useEffect(() => setSheet(worksheet()), [])
  const grids = sheet.slice(0, count).map((item, i) => ({
    title: m.puzzle.replace("{number}", String(i + 1)),
    grid: puzzle(item, clues),
    answer: item.answer,
  }))
  function page(answers: boolean) {
    return (
      <section>
        <h2>{answers ? m.answers : m.puzzles}</h2>
        <div data-count={count}>
          {grids.map(({ title, grid, answer }) => (
            <Grid
              key={title}
              title={title}
              grid={grid}
              answerDigit={m.answerDigit}
              answer={answers ? answer : undefined}
            />
          ))}
        </div>
      </section>
    )
  }
  const select =
    "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <fieldset
        disabled={!sheet.length}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-sm font-medium"
      >
        <div className="grid grid-cols-2 gap-3">
          <label className="grid content-end gap-1.5">
            {m.clues}
            <select
              className={select}
              value={clues}
              onChange={(e) => {
                setClues(Number(e.target.value))
                setShow(false)
              }}
            >
              {[32, 40, 48].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="grid content-end gap-1.5">
            {m.count}
            <select
              className={select}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            >
              {[1, 2, 4].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        </div>
        <Button
          variant="outline"
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => {
            setSheet(worksheet())
            setNumber(number + 1)
            setShow(false)
          }}
        >
          <Shuffle />
          {m.new}
        </Button>
        <label className="grid gap-1.5 border-t pt-4">
          {m.paper}
          <select
            className={select}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <label className="flex min-h-10 items-center gap-2">
          <input
            className="size-5 shrink-0"
            type="checkbox"
            checked={include}
            onChange={(e) => setInclude(e.target.checked)}
          />
          {m.include}
        </label>
        <Button
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-3">
        <div className="flex flex-wrap justify-center gap-1">
          {[false, true].map((active) => (
            <Button
              key={String(active)}
              aria-pressed={show === active}
              variant={show === active ? "outline" : "ghost"}
              disabled={!sheet.length}
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => setShow(active)}
            >
              {active ? m.answers : m.puzzles}
            </Button>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground">{m.hint}</p>
        <div role="status" className="sr-only">
          {sheet.length > 0 && m.generated.replace("{number}", String(number))}
        </div>
        <div
          className={
            count === 4
              ? "grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-5"
              : "grid gap-5"
          }
        >
          {grids.map(({ title, grid, answer }) => (
            <div
              key={title}
              className="@container grid min-w-0 justify-items-center gap-2"
            >
              <Grid
                grid={grid}
                title={title}
                answerDigit={m.answerDigit}
                answer={show ? answer : undefined}
              />
              <ToolCopyButton
                key={grid}
                value={grid}
                copyLabel={m.copy}
                ariaLabel={m.copy + " · " + title}
                failedLabel={m.failed}
                copiedLabel={m.copied}
                className="h-auto min-h-10 max-w-full whitespace-normal"
              />
            </div>
          ))}
        </div>
      </div>
      {!!sheet.length &&
        createPortal(
          <div className="sudoku-print" data-size={paper}>
            {page(false)}
            {include && page(true)}
          </div>,
          document.body
        )}
    </div>
  )
}
