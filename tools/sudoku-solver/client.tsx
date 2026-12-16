import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  BookOpen,
  Check,
  Eraser,
  Eye,
  Lightbulb,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { conflicts, empty, example, normalize, solve } from "./core/sudoku"
import { arrowTarget, position, put } from "./grid"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function SudokuSolver({ messages: m }: { messages: Messages }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [grid, setGrid] = useState(empty)
  const [selected, setSelected] = useState(0)
  const [answer, setAnswer] = useState("")
  const [status, setStatus] = useState("")
  const [draft, setDraft] = useState("")
  const [invalid, setInvalid] = useState(false)
  const pastePanel = useRef<HTMLDetailsElement>(null)
  const board = useRef<HTMLDivElement>(null)
  const bad = conflicts(grid)
  const shown = answer || grid
  const full = !shown.includes("0")
  const locked = !ready || !!answer
  const blocked = !ready || grid === empty || bad.size > 0
  const message = bad.size ? m.duplicate : status
  function select(i: number) {
    setSelected(i)
    board.current!.querySelectorAll("button")[i]!.focus()
  }
  function reset(next: string) {
    setGrid(next)
    setAnswer("")
    setStatus("")
  }
  function load(value: string) {
    const next = normalize(value)
    if (!/^\d{81}$/.test(next)) {
      pastePanel.current!.open = true
      pastePanel.current!.querySelector("textarea")!.focus()
      setDraft(value)
      setInvalid(true)
      return
    }
    pastePanel.current!.open = false
    setDraft("")
    setInvalid(false)
    reset(next)
    select(0)
  }
  function enter(d: string) {
    reset(put(grid, selected, d))
    select(Math.min(80, selected + 1))
  }
  function erase(backspace: boolean) {
    const i =
      backspace && grid[selected] === "0" ? Math.max(0, selected - 1) : selected
    reset(put(grid, i, "0"))
    select(i)
  }
  function keydown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    const next = arrowTarget(selected, e.key)
    if (next !== undefined) {
      e.preventDefault()
      select(next)
      return
    }
    if (locked) return
    const digit = normalize(e.key)
    if (/^\d$/.test(digit)) {
      e.preventDefault()
      enter(digit)
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault()
      erase(e.key === "Backspace")
    }
  }
  function run(action: "check" | "reveal" | "solve") {
    const result = solve(grid)
    if (typeof result === "string") {
      setStatus(m[result])
      return
    }
    const { solution } = result
    if (action === "check") {
      setStatus(full ? m.complete : m.unique)
      return
    }
    board.current!.scrollIntoView({ block: "nearest" })
    if (action === "solve") {
      setAnswer(solution)
      setStatus(m.solved)
      return
    }
    const next = shown.indexOf("0", selected)
    const i = next < 0 ? shown.indexOf("0") : next
    const digit = solution[i]!
    setAnswer(put(shown, i, digit))
    setSelected(i)
    setStatus(position(m.revealed, i).replace("{digit}", digit))
  }
  return (
    <div className="mx-auto grid w-full max-w-5xl min-w-0 gap-5 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="mx-auto grid w-full max-w-[32rem] min-w-0 content-start gap-3">
        <div
          ref={board}
          role="group"
          dir="ltr"
          aria-label={m.grid}
          className="grid aspect-square grid-cols-9 grid-rows-9 overflow-hidden rounded-lg border-2 border-foreground"
          onPaste={(e) => {
            e.preventDefault()
            load(e.clipboardData.getData("text"))
          }}
        >
          {Array.from(shown, (d, i) => {
            const row = Math.floor(i / 9),
              col = i % 9
            const revealed = grid[i] !== d
            const conflict = bad.has(i)
            return (
              <button
                key={i}
                type="button"
                tabIndex={i === selected ? 0 : -1}
                aria-label={[
                  position(m.cell, i),
                  d === "0" ? m.blank : d,
                  conflict ? m.conflict : revealed ? m.answer : null,
                ]
                  .filter(Boolean)
                  .join(" · ")}
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                onKeyDown={keydown}
                className={cn(
                  "grid min-w-0 cursor-pointer place-items-center text-lg font-bold tabular-nums focus-visible:outline-2 focus-visible:-outline-offset-4 sm:text-2xl",
                  col < 8 && "border-r",
                  row < 8 && "border-b",
                  col % 3 === 2 && col < 8 && "border-r-2 border-r-foreground",
                  row % 3 === 2 && row < 8 && "border-b-2 border-b-foreground",
                  (row === Math.floor(selected / 9) || col === selected % 9) &&
                    "bg-muted",
                  revealed && "font-normal text-blue-700 dark:text-blue-300",
                  conflict &&
                    "bg-red-100 text-red-800 underline dark:bg-red-950 dark:text-red-200",
                  i === selected &&
                    "bg-blue-100 ring-2 ring-blue-600 ring-inset dark:bg-blue-950 dark:ring-blue-400"
                )}
              >
                {d === "0" ? null : d}
              </button>
            )
          })}
        </div>
        {!answer && (
          <div className="grid grid-cols-9 gap-1" dir="ltr">
            {Array.from("123456789", (d) => (
              <Button
                key={d}
                variant="outline"
                className="h-11 px-0 text-lg"
                disabled={!ready}
                onClick={() => enter(d)}
              >
                {d}
              </Button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal">
          {answer ? (
            <Button variant="outline" onClick={() => reset(grid)}>
              <Undo2 />
              {m.back}
            </Button>
          ) : (
            <>
              <Button
                disabled={!ready || grid[selected] === "0"}
                variant="outline"
                onClick={() => erase(false)}
              >
                <Eraser />
                {m.erase}
              </Button>
              <Button
                variant="ghost"
                disabled={!ready}
                onClick={() => {
                  reset(grid === empty ? example : empty)
                  select(0)
                }}
              >
                {grid === empty ? <BookOpen /> : <Trash2 />}
                {grid === empty ? m.example : m.clear}
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="grid min-w-0 content-start gap-4">
        <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 [&_button]:h-auto [&_button]:min-h-11 [&_button]:whitespace-normal">
          <p
            role="status"
            className={cn(
              "text-sm",
              bad.size > 0 ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {message || m.hint}
          </p>
          {!answer && (
            <Button
              variant="outline"
              disabled={blocked}
              onClick={() => run("check")}
            >
              <Check />
              {m.check}
            </Button>
          )}
          {!full && (
            <>
              <Button
                variant="outline"
                disabled={blocked}
                onClick={() => run("reveal")}
              >
                <Lightbulb />
                {m.reveal}
              </Button>
              <Button disabled={blocked} onClick={() => run("solve")}>
                <Eye />
                {m.solve}
              </Button>
            </>
          )}
          {full && !bad.size && (
            <ToolCopyButton
              value={shown.match(/.{9}/g)!.join("\n")}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <details
          ref={pastePanel}
          className="min-w-0 rounded-xl border bg-card p-4"
        >
          <summary className="cursor-pointer font-medium">{m.paste}</summary>
          <div className="mt-3 grid gap-3">
            <label className="grid min-w-0 gap-2 text-sm">
              {m.format}
              <Textarea
                dir="ltr"
                className="min-h-24 font-mono"
                spellCheck={false}
                value={draft}
                aria-invalid={invalid}
                onChange={(e) => {
                  setDraft(e.currentTarget.value)
                  setInvalid(false)
                }}
              />
            </label>
            {invalid && (
              <p role="alert" className="text-sm text-destructive">
                {m.invalid}
              </p>
            )}
            <Button
              variant="outline"
              disabled={!ready || !draft.trim()}
              onClick={() => load(draft)}
            >
              {m.load}
            </Button>
          </div>
        </details>
      </div>
    </div>
  )
}
