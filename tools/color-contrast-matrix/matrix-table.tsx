import type { KeyboardEvent } from "react"
import { Check, X } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import type { Messages } from "./messages"

interface Cell {
  readonly row: number
  readonly column: number
}

function Swatch({ color }: { color: string }) {
  return (
    <span
      dir="ltr"
      className="inline-flex items-center gap-1.5 whitespace-nowrap"
    >
      <span
        className="size-3.5 shrink-0 rounded-full border border-black/20 dark:border-white/20"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <code className="font-mono text-xs">{color}</code>
    </span>
  )
}

function formatPair(
  template: string,
  text: string,
  background: string,
  ratio: string,
  result: string
) {
  return template
    .replace("{text}", text)
    .replace("{background}", background)
    .replace("{ratio}", ratio)
    .replace("{result}", result)
}

function ContrastMatrixTable({
  colors,
  ratios,
  descriptionId,
  minimum,
  formatRatio,
  selected,
  onSelect,
  direction,
  messages: m,
}: {
  colors: readonly string[]
  ratios: readonly number[][]
  descriptionId: string
  minimum: number
  formatRatio: (ratio: number) => string
  selected: Cell
  onSelect: (cell: Cell) => void
  direction: "ltr" | "rtl"
  messages: Messages
}) {
  function move(
    event: KeyboardEvent<HTMLButtonElement>,
    row: number,
    column: number
  ) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const last = colors.length - 1
    const side = direction === "rtl" ? -1 : 1
    if (event.key === "ArrowDown") row = Math.min(last, row + 1)
    else if (event.key === "ArrowUp") row = Math.max(0, row - 1)
    else if (event.key === "ArrowRight")
      column = Math.min(last, Math.max(0, column + side))
    else if (event.key === "ArrowLeft")
      column = Math.min(last, Math.max(0, column - side))
    else return
    event.preventDefault()
    onSelect({ row, column })
    const next = event.currentTarget
      .closest("table")
      ?.querySelector<HTMLButtonElement>(
        `[data-row="${row}"][data-column="${column}"]`
      )
    next?.focus({ preventScroll: true })
    next?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }

  return (
    <div className="max-h-112 scroll-ps-24 scroll-pt-10 overflow-auto rounded-md border">
      <table
        className="w-full border-separate border-spacing-0 text-sm"
        aria-label={m.matrix}
        aria-describedby={descriptionId}
      >
        <thead>
          <tr>
            <th className="sticky start-0 top-0 z-30 border-e border-b bg-muted px-2 py-2" />
            {colors.map((color) => (
              <th
                key={color}
                scope="col"
                className="sticky top-0 z-20 border-b bg-muted px-2 py-2 font-medium"
              >
                <Swatch color={color} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ratios.map((rowRatios, row) => (
            <tr key={colors[row]}>
              <th
                scope="row"
                className="sticky start-0 z-10 border-e border-b bg-muted px-2 py-2 text-start font-medium"
              >
                <Swatch color={colors[row]!} />
              </th>
              {rowRatios.map((ratio, column) => {
                const pass = ratio >= minimum
                const current =
                  row === selected.row && column === selected.column
                const value = formatRatio(ratio)
                return (
                  <td
                    key={colors[column]}
                    className="border-e border-b p-0.5 last:border-e-0"
                  >
                    <button
                      type="button"
                      data-row={row}
                      data-column={column}
                      aria-label={formatPair(
                        m.pairLabel,
                        colors[row]!,
                        colors[column]!,
                        value,
                        pass ? m.pass : m.fail
                      )}
                      aria-pressed={current}
                      tabIndex={current ? 0 : -1}
                      onClick={() => onSelect({ row, column })}
                      onKeyDown={(event) => move(event, row, column)}
                      className={cn(
                        "grid min-h-14 w-full min-w-18 place-content-center gap-0.5 rounded-sm px-2 py-1.5 text-center tabular-nums outline-none hover:ring-1 hover:ring-inset focus-visible:ring-2 focus-visible:ring-inset",
                        pass
                          ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
                          : "bg-muted/35 text-muted-foreground",
                        current && "ring-2 ring-primary ring-inset"
                      )}
                    >
                      <bdi className="font-semibold">{value}:1</bdi>
                      <span className="flex items-center justify-center gap-0.5 text-xs whitespace-nowrap">
                        {pass ? (
                          <Check className="size-3" aria-hidden="true" />
                        ) : (
                          <X className="size-3" aria-hidden="true" />
                        )}
                        {pass ? m.pass : m.fail}
                      </span>
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export { ContrastMatrixTable, Swatch }
export type { Cell }
