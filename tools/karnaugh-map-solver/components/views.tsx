import { cn } from "@workspace/ui/lib/utils"
import { useId } from "react"

import type { Messages } from "../client"
import { cellBits, mapAxes, variableNames } from "../core/karnaugh"
import type { Cell, Variables } from "../core/karnaugh"

type ViewsProps = {
  variables: Variables
  cells: Cell[]
  highlighted: number[]
  messages: Messages
  onCycle: (index: number) => void
}

function CellButton({
  index,
  value,
  messages,
  onCycle,
  isMap,
  highlighted,
}: {
  index: number
  value: Cell
  messages: Messages
  onCycle: (index: number) => void
  isMap?: boolean
  highlighted: boolean
}) {
  const label = messages.cell
    .replace("{index}", String(index))
    .replace("{value}", value === "X" ? messages.dontCare : value)
  return (
    <button
      aria-label={label}
      data-highlighted={highlighted ? "true" : undefined}
      type="button"
      onClick={() => onCycle(index)}
      className={cn(
        "relative grid w-full place-items-center rounded-md border bg-background font-mono font-semibold hover:border-primary/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        isMap
          ? "min-h-13 text-xl sm:min-h-16"
          : "mx-auto min-h-7 max-w-14 text-sm",
        value === "X" && "text-muted-foreground",
        highlighted &&
          "border-2 border-sky-600/65 bg-sky-500/12 dark:border-sky-400/70 dark:bg-sky-400/12"
      )}
    >
      {isMap && (
        <span
          aria-hidden="true"
          className="absolute start-1 top-1 text-[10px] leading-none font-normal text-muted-foreground sm:start-1.5"
        >
          {index}
        </span>
      )}
      {value}
    </button>
  )
}

function KarnaughMap({
  variables,
  cells,
  highlighted,
  messages,
  onCycle,
}: ViewsProps) {
  const { rows, columns, rowBits, columnBits } = mapAxes(variables)
  const axes = `${variableNames.slice(0, rowBits).join("")} / ${variableNames.slice(rowBits, variables).join("")}`
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border bg-card p-3 shadow-sm sm:p-4">
      <h2 className="mb-3 text-base font-semibold">{messages.map}</h2>
      <table
        dir="ltr"
        aria-label={messages.map}
        className="w-full table-fixed border-separate border-spacing-1 font-mono"
      >
        <thead>
          <tr>
            <th
              scope="col"
              className="text-[10px] font-semibold whitespace-nowrap text-muted-foreground sm:text-xs"
            >
              {axes}
            </th>
            {columns.map((column) => (
              <th key={column} scope="col" className="text-xs font-medium">
                {cellBits(column, columnBits)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row}>
              <th scope="row" className="text-xs font-medium">
                {cellBits(row, rowBits)}
              </th>
              {columns.map((column) => {
                const index = (row << columnBits) | column
                return (
                  <td key={column}>
                    <CellButton
                      index={index}
                      value={cells[index]!}
                      messages={messages}
                      onCycle={onCycle}
                      isMap
                      highlighted={highlighted.includes(index)}
                    />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

function TruthTable({
  variables,
  cells,
  highlighted,
  messages,
  onCycle,
}: ViewsProps) {
  const headingId = useId()
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm">
      <h2 id={headingId} className="px-3 py-3 text-base font-semibold sm:px-4">
        {messages.table}
      </h2>
      <div
        className="max-h-78 scroll-pt-10 overflow-auto border-t focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
        role="region"
        aria-labelledby={headingId}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The truth table scrolls vertically.
        tabIndex={0}
      >
        <table
          dir="ltr"
          aria-label={messages.table}
          className="w-full table-fixed text-center text-sm"
        >
          <thead className="sticky top-0 z-10 bg-muted">
            <tr>
              <th scope="col" className="py-2 font-mono font-medium">
                #
              </th>
              {variableNames.slice(0, variables).map((variable) => (
                <th
                  key={variable}
                  scope="col"
                  className="py-2 font-mono font-medium"
                >
                  {variable}
                </th>
              ))}
              <th
                scope="col"
                className="w-[23%] px-1 py-2 text-xs font-medium wrap-anywhere"
              >
                {messages.output}
              </th>
            </tr>
          </thead>
          <tbody>
            {cells.map((value, index) => (
              <tr key={index} className="border-t">
                <th
                  scope="row"
                  className="py-1 font-mono text-xs font-normal text-muted-foreground"
                >
                  {index}
                </th>
                {cellBits(index, variables)
                  .split("")
                  .map((bit, offset) => (
                    <td key={offset} className="py-1 font-mono">
                      {bit}
                    </td>
                  ))}
                <td className="px-1 py-1">
                  <CellButton
                    index={index}
                    value={value}
                    messages={messages}
                    onCycle={onCycle}
                    highlighted={highlighted.includes(index)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export { KarnaughMap, TruthTable }
