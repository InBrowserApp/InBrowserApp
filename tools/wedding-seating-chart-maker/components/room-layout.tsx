import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { LayoutGrid, Plus, TriangleAlert } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { format } from "../model"
import type { Messages, TableWithGuests } from "../model"
import { GUEST_DRAG_TYPE } from "./guest-panel"

const TABLE_DRAG_TYPE = "application/x-seating-chart-table"

type Props = {
  tables: TableWithGuests[]
  tableNames: Map<string, string>
  messages: Messages
  number: Intl.NumberFormat
  onAdd: () => void
  onEdit: (table: TableWithGuests) => void
  onAssign: (guestId: string, tableId: string) => void
  onMove: (tableId: string, index: number) => void
}

export function RoomLayout({
  tables,
  tableNames,
  messages,
  number,
  onAdd,
  onEdit,
  onAssign,
  onMove,
}: Props) {
  const [dropTarget, setDropTarget] = useState<string | null>(null)
  return (
    <section
      className="min-w-0 overflow-hidden rounded-xl border bg-card"
      aria-labelledby="seating-room"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 p-4">
        <div className="min-w-0 flex-1 basis-48">
          <h2
            id="seating-room"
            className="font-heading text-base font-semibold"
          >
            {messages.roomLayout}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {messages.layoutHint}
          </p>
        </div>
        <Button type="button" size="sm" onClick={onAdd}>
          <Plus aria-hidden="true" className="size-4" />
          {messages.addTable}
        </Button>
      </div>
      <div className="border-t bg-rose-50/60 [background-image:radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:16px_16px] p-3 text-foreground sm:p-5 dark:bg-rose-950/15">
        {tables.length ? (
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {tables.map((table, index) => {
              const count = table.guests.length
              const over = count > table.capacity
              const occupancy = format(messages.tableOccupancy, {
                seated: number.format(count),
                capacity: number.format(table.capacity),
              })
              const name = tableNames.get(table.id)
              return (
                <button
                  key={table.id}
                  type="button"
                  className={cn(
                    "group flex min-h-28 min-w-0 cursor-grab flex-col items-center justify-center gap-2 rounded-lg border bg-card/95 px-1 py-3 text-center shadow-xs hover:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:cursor-grabbing sm:min-h-32 sm:px-2",
                    over && "border-amber-400 dark:border-amber-700",
                    dropTarget === table.id &&
                      "border-primary bg-primary/10 ring-2 ring-primary"
                  )}
                  aria-label={`${name}. ${occupancy}`}
                  draggable
                  onClick={() => onEdit(table)}
                  onDragStart={(event) => {
                    event.dataTransfer.setData(TABLE_DRAG_TYPE, table.id)
                    event.dataTransfer.effectAllowed = "move"
                  }}
                  onDragEnd={() => setDropTarget(null)}
                  onDragOver={(event) => {
                    if (
                      !event.dataTransfer.types.some(
                        (type) =>
                          type === GUEST_DRAG_TYPE || type === TABLE_DRAG_TYPE
                      )
                    )
                      return
                    event.preventDefault()
                    event.dataTransfer.dropEffect = "move"
                    setDropTarget(table.id)
                  }}
                  onDragLeave={(event) => {
                    if (
                      !(event.relatedTarget instanceof Node) ||
                      !event.currentTarget.contains(event.relatedTarget)
                    )
                      setDropTarget(null)
                  }}
                  onDrop={(event) => {
                    event.preventDefault()
                    setDropTarget(null)
                    const guest = event.dataTransfer.getData(GUEST_DRAG_TYPE)
                    const movedTable =
                      event.dataTransfer.getData(TABLE_DRAG_TYPE)
                    if (guest) onAssign(guest, table.id)
                    else if (movedTable) onMove(movedTable, index)
                  }}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-11 max-w-full items-center justify-center border-2 border-rose-200 bg-rose-100/70 text-xs font-semibold text-rose-950 tabular-nums sm:h-14 dark:border-rose-700 dark:bg-rose-950 dark:text-rose-100",
                      table.shape === "round"
                        ? "w-11 rounded-full sm:w-14"
                        : "w-20 rounded-lg",
                      over &&
                        "border-amber-400 bg-amber-100 text-amber-950 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200"
                    )}
                  >
                    {number.format(count)}/{number.format(table.capacity)}
                  </span>
                  <span className="line-clamp-2 text-xs font-medium break-words sm:text-sm">
                    {name}
                  </span>
                  {over && (
                    <span className="flex items-center justify-center gap-1 text-[0.7rem] leading-tight text-amber-900 dark:text-amber-200">
                      <TriangleAlert
                        aria-hidden="true"
                        className="size-3 shrink-0"
                      />
                      {format(messages.overCapacityBy, {
                        count: number.format(count - table.capacity),
                      })}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        ) : (
          <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-card/85 p-5 text-center text-sm text-muted-foreground">
            <LayoutGrid aria-hidden="true" className="size-7" />
            <p>{messages.emptyLayout}</p>
          </div>
        )}
      </div>
    </section>
  )
}
