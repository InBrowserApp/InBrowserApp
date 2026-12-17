import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./chart.css"

export type Messages = typeof english
const sizes = [9, 10, 12, 15, 20]
function equation(row: number, col: number) {
  return row + " × " + col + " = " + row * col
}

export default function MultiplicationChart({
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [size, setSize] = useState(12)
  const [blank, setBlank] = useState(false)
  const [paper, setPaper] = useState("A4")
  const [[row, col], select] = useState<[number, number]>([7, 8])
  const table = useRef<HTMLTableElement>(null)
  const factors = Array.from({ length: size }, (_, i) => i + 1)

  function move(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    let r = row,
      c = col
    switch (e.key) {
      case "ArrowUp":
        r--
        break
      case "ArrowDown":
        r++
        break
      case "ArrowLeft":
        c--
        break
      case "ArrowRight":
        c++
        break
      case "Home":
        c = 1
        break
      case "End":
        c = size
        break
      default:
        return
    }
    e.preventDefault()
    table.current?.rows[r]?.cells[c]?.querySelector("button")?.focus()
  }

  function chart(print: boolean) {
    return (
      <table
        dir="ltr"
        ref={print ? undefined : table}
        className={print ? "times-print" : "times-grid"}
        style={
          print ? undefined : { minWidth: (size + 1) * (size === 20 ? 32 : 26) }
        }
      >
        <caption dir="auto" className={print ? "" : "sr-only"}>
          {print && blank ? m.practice : m.title}
        </caption>
        <thead>
          <tr>
            <th scope="col">×</th>
            {factors.map((c) => (
              <th scope="col" key={c} data-active={!print && c === col}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {factors.map((r) => (
            <tr key={r}>
              <th scope="row" data-active={!print && r === row}>
                {r}
              </th>
              {factors.map((c) => {
                const active = r === row && c === col
                function choose() {
                  if (!active) select([r, c])
                }
                return (
                  <td key={c} data-guide={!print && (r === row || c === col)}>
                    {print ? (
                      blank ? null : (
                        r * c
                      )
                    ) : (
                      <button
                        type="button"
                        aria-label={equation(r, c)}
                        aria-pressed={active}
                        tabIndex={active ? 0 : -1}
                        onKeyDown={move}
                        onFocus={choose}
                        onClick={choose}
                      >
                        {r * c}
                      </button>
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
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="flex flex-wrap items-end gap-3 [&_label]:text-sm [&_label]:font-medium [&_select]:h-11 [&_select]:rounded-lg [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-3">
        <label className="grid grow gap-1.5">
          {m.size}
          <select
            dir="ltr"
            value={size}
            onChange={(e) => {
              const n = Number(e.target.value)
              setSize(n)
              select([Math.min(n, row), Math.min(n, col)])
            }}
          >
            {sizes.map((n) => (
              <option key={n} value={n}>
                {n} × {n}
              </option>
            ))}
          </select>
        </label>
        <label className="grid grow gap-1.5">
          {m.paper}
          <select value={paper} onChange={(e) => setPaper(e.target.value)}>
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-2">
          <input
            type="checkbox"
            className="size-5 shrink-0"
            checked={blank}
            onChange={(e) => setBlank(e.target.checked)}
          />
          {m.blank}
        </label>
        <Button
          className="h-auto min-h-11 max-w-full whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <output dir="ltr" className="text-2xl font-semibold tabular-nums">
          {equation(row, col)}
        </output>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <div
        dir="ltr"
        className="max-h-[62svh] min-w-0 scroll-pt-12 scroll-pl-16 overflow-auto rounded-lg border"
      >
        {chart(false)}
      </div>
      {ready &&
        createPortal(
          <div className="times-page" data-size={paper}>
            {chart(true)}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
