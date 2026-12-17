import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer, Shuffle } from "@workspace/ui/icons"
import { generate, sizes, type Size } from "./core/maze"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function MazeGenerator({ messages: m }: { messages: Messages }) {
  const [maze, setMaze] = useState<ReturnType<typeof generate>>()
  const [number, setNumber] = useState(1)
  const [show, setShow] = useState(false)
  const [paper, setPaper] = useState("A4")
  const [include, setInclude] = useState(true)
  useEffect(() => setMaze(generate("medium")), [])
  function replace(size: Size) {
    setMaze(generate(size))
    setNumber(number + 1)
    setShow(false)
  }
  function drawing(solution: boolean) {
    if (!maze) return <div className="maze-drawing aspect-[16.2/22.5]" />
    const { width, height, walls, points } = maze
    return (
      <svg
        role="img"
        aria-label={solution ? m.solution : m.hint}
        viewBox={`-0.1 -1.25 ${width + 0.2} ${height + 2.5}`}
        className="maze-drawing"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={walls} strokeWidth=".105" />
        <g className="maze-guide" strokeWidth=".2">
          <path
            d={`M.5 -1v.8m-.3 -.3l.3 .3 .3 -.3M${width - 0.5} ${height + 0.2}v.8m-.3 -.3l.3 .3 .3 -.3`}
          />
          {solution && <polyline points={points} />}
        </g>
      </svg>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <fieldset
        disabled={!maze}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-sm font-medium"
      >
        <label className="grid gap-1.5">
          {m.size}
          <select
            className={selectClass}
            value={maze?.size ?? "medium"}
            onChange={(e) => replace(e.target.value as Size)}
          >
            {(Object.keys(sizes) as Size[]).map((key) => (
              <option key={key} value={key}>
                {`${m[key]} · \u200e${sizes[key]} × ${(sizes[key] * 5) / 4}\u200e`}
              </option>
            ))}
          </select>
        </label>
        <Button
          variant="outline"
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => replace(maze!.size)}
        >
          <Shuffle />
          {m.newMaze}
        </Button>
        <label className="grid gap-1.5 border-t pt-4">
          {m.paper}
          <select
            className={selectClass}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option>A4</option>
            <option value="Letter">US Letter</option>
          </select>
        </label>
        <label className="flex min-h-10 items-center gap-2">
          <input
            type="checkbox"
            className="size-5 shrink-0"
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
      <div className="grid min-w-0 justify-items-center gap-2 rounded-xl border bg-card p-3">
        <div className="flex flex-wrap justify-center gap-1">
          {[false, true].map((active) => (
            <Button
              key={String(active)}
              disabled={!maze}
              variant={show === active ? "outline" : "ghost"}
              className="h-auto min-h-10 max-w-full whitespace-normal"
              aria-pressed={show === active}
              onClick={() => setShow(active)}
            >
              {active ? m.solution : m.puzzle}
            </Button>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground">{m.hint}</p>
        {drawing(show)}
        <div className="sr-only" role="status">
          {maze && m.generated.replace("{number}", String(number))}
        </div>
      </div>
      {maze &&
        createPortal(
          <div className="maze-print" data-size={paper}>
            <section>
              <h2>{m.puzzle}</h2>
              {drawing(false)}
            </section>
            {include && (
              <section>
                <h2>{m.solution}</h2>
                {drawing(true)}
              </section>
            )}
          </div>,
          document.body
        )}
    </div>
  )
}
