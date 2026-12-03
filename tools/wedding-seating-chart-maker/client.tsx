import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Dialog, DialogContent } from "@workspace/ui/components/ui/dialog"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Sparkles } from "@workspace/ui/icons"
import { ExportMenu, SeatingCheck } from "./components/chart-actions"
import { GuestDialog, TableDialog } from "./components/edit-dialogs"
import { GuestPanel } from "./components/guest-panel"
import type { GuestFilter } from "./components/guest-panel"
import { ImportDialog } from "./components/import-dialog"
import { RoomLayout } from "./components/room-layout"
import {
  addGuests,
  exampleChart,
  initialChart,
  moveTable,
  newTable,
  removeTable,
  STORAGE_KEY,
  tableName,
  updateGuest,
  withGuests,
} from "./model"
import type { Chart, Messages } from "./model"

type Editor = { kind: "import" } | { kind: "guest" | "table"; id: string }

export default function SeatingChart({
  language,
  messages,
}: {
  language: string
  messages: Messages
}) {
  const [storedChart, setChart] = useState<Chart | null>(null)
  const [saved, setSaved] = useState(false)
  const [example, setExample] = useState<Chart | null>(null)
  const [filter, setFilter] = useState<GuestFilter>("all")
  const [query, setQuery] = useState("")
  const [editor, setEditor] = useState<Editor | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      setChart(stored ? (JSON.parse(stored) as Chart) : initialChart)
    } catch {
      setChart(initialChart)
    }
  }, [])

  useEffect(() => {
    if (!storedChart) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storedChart))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }, [storedChart])

  const chart = example ?? storedChart ?? initialChart
  const tables = withGuests(chart)
  const number = new Intl.NumberFormat(language)
  const tableNames = new Map(
    tables.map((table) => [table.id, tableName(table, messages, number)])
  )
  const unassigned = chart.guests.filter((guest) => !guest.tableId).length
  const overCapacity = tables.filter(
    (table) => table.guests.length > table.capacity
  )
  const openSeats = tables.reduce(
    (count, table) => count + Math.max(0, table.capacity - table.guests.length),
    0
  )
  const guest =
    editor?.kind === "guest"
      ? chart.guests.find(({ id }) => id === editor.id)
      : undefined
  const table =
    editor?.kind === "table"
      ? tables.find(({ id }) => id === editor.id)
      : undefined
  const blank = !chart.title && !chart.guests.length && !chart.tables.length

  function update(change: (current: Chart) => Chart) {
    const setCurrentChart = example ? setExample : setChart
    setCurrentChart((current) => change(current ?? initialChart))
  }

  function openEditor(next: Editor) {
    returnFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    setEditor(next)
  }

  function reorder(id: string, index: number) {
    update((current) => ({
      ...current,
      tables: moveTable(current.tables, id, index),
    }))
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-end gap-3 rounded-xl border bg-card p-4">
        <div className="grid min-w-0 flex-1 basis-48 gap-1.5">
          <Label htmlFor="seating-event-name">{messages.eventName}</Label>
          <Input
            id="seating-event-name"
            className="max-w-md"
            placeholder={messages.eventPlaceholder}
            value={chart.title}
            onChange={(event) => {
              const title = event.target.value
              update((current) => ({ ...current, title }))
            }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {blank && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => setExample(exampleChart())}
            >
              <Sparkles aria-hidden="true" className="size-4" />
              {messages.example}
            </Button>
          )}
          {example && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setExample(null)
                setFilter("all")
                setQuery("")
              }}
            >
              {messages.exitExample}
            </Button>
          )}
          <ExportMenu
            chart={chart}
            tables={tables}
            tableNames={tableNames}
            messages={messages}
            language={language}
          />
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-4">
        {[
          [messages.assigned, chart.guests.length - unassigned],
          [messages.unassigned, unassigned],
          [messages.openSeats, openSeats],
          [messages.overCapacity, overCapacity.length],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex min-w-0 flex-col gap-1 bg-card px-4 py-2.5"
          >
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-lg font-semibold tabular-nums">
              {number.format(Number(value))}
            </dd>
          </div>
        ))}
      </dl>
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(15rem,0.85fr)_minmax(0,1.65fr)]">
        <GuestPanel
          guests={chart.guests}
          tableNames={tableNames}
          messages={messages}
          filter={filter}
          query={query}
          number={number}
          searchRef={searchRef}
          onFilter={setFilter}
          onSearch={setQuery}
          onAdd={(name) => update((current) => addGuests(current, [name]))}
          onEdit={(guest) => openEditor({ kind: "guest", id: guest.id })}
          onImport={() => openEditor({ kind: "import" })}
        />
        <div className="grid min-w-0 gap-4">
          <RoomLayout
            tables={tables}
            tableNames={tableNames}
            messages={messages}
            number={number}
            onAdd={() =>
              update((current) => ({
                ...current,
                tables: [...current.tables, newTable(current.tables)],
              }))
            }
            onEdit={(table) => openEditor({ kind: "table", id: table.id })}
            onAssign={(guestId, tableId) =>
              update((current) => ({
                ...current,
                guests: current.guests.map((guest) =>
                  guest.id === guestId ? { ...guest, tableId } : guest
                ),
              }))
            }
            onMove={reorder}
          />
          <SeatingCheck
            unassigned={unassigned}
            overCapacity={overCapacity}
            hasGuests={Boolean(chart.guests.length)}
            messages={messages}
            number={number}
            tableNames={tableNames}
            onShowUnassigned={() => {
              setFilter("unassigned")
              setQuery("")
              searchRef.current?.focus()
            }}
            onEditTable={(id) => openEditor({ kind: "table", id })}
          />
        </div>
      </div>
      {saved && !example && (
        <p className="text-xs text-muted-foreground">{messages.savedLocally}</p>
      )}
      <Dialog
        open={editor !== null}
        onOpenChange={(open) => {
          if (!open) setEditor(null)
        }}
      >
        <DialogContent
          closeLabel={messages.cancel}
          {...(guest ? { "aria-describedby": undefined } : {})}
          className="max-h-[calc(100dvh-2rem)] overflow-y-auto"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            if (returnFocus.current?.isConnected) returnFocus.current.focus()
            else searchRef.current?.focus()
          }}
        >
          {editor?.kind === "import" && (
            <ImportDialog
              messages={messages}
              onClose={() => setEditor(null)}
              onImport={(names) => {
                update((current) => addGuests(current, names))
                setFilter("all")
                setQuery("")
                setEditor(null)
              }}
            />
          )}
          {guest && (
            <GuestDialog
              key={guest.id}
              guest={guest}
              tables={tables}
              tableNames={tableNames}
              messages={messages}
              onSave={(next) => {
                update((current) => updateGuest(current, next))
                setEditor(null)
              }}
              onRemove={() => {
                update((current) => ({
                  ...current,
                  guests: current.guests.filter(({ id }) => id !== guest.id),
                }))
                setEditor(null)
              }}
            />
          )}
          {table && (
            <TableDialog
              key={table.id}
              table={table}
              name={tableNames.get(table.id) ?? ""}
              index={tables.indexOf(table)}
              tableCount={tables.length}
              messages={messages}
              onSave={(next) => {
                update((current) => ({
                  ...current,
                  tables: current.tables.map((candidate) =>
                    candidate.id === next.id ? next : candidate
                  ),
                }))
                setEditor(null)
              }}
              onMove={(index) => reorder(table.id, index)}
              onRemove={() => {
                update((current) => removeTable(current, table.id))
                setEditor(null)
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
