import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/ui/dialog"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ArrowDown, ArrowUp, Trash2 } from "@workspace/ui/icons"
import type { Guest, Messages, SeatingTable, TableWithGuests } from "../model"

const selectClass =
  "h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

type GuestProps = {
  guest: Guest
  tables: TableWithGuests[]
  tableNames: Map<string, string>
  messages: Messages
  onSave: (guest: Guest) => void
  onRemove: () => void
}

export function GuestDialog({
  guest,
  tables,
  tableNames,
  messages,
  onSave,
  onRemove,
}: GuestProps) {
  const [name, setName] = useState(guest.name)
  const [tableId, setTableId] = useState(guest.tableId ?? "")

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (name.trim())
          onSave({ ...guest, name: name.trim(), tableId: tableId || null })
      }}
    >
      <DialogHeader className="text-start sm:text-start">
        <DialogTitle>{messages.guestDetails}</DialogTitle>
      </DialogHeader>
      <div className="grid gap-2">
        <Label htmlFor="seating-guest-edit">{messages.guestName}</Label>
        <Input
          id="seating-guest-edit"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="seating-assignment">{messages.table}</Label>
        <select
          id="seating-assignment"
          className={selectClass}
          value={tableId}
          onChange={(event) => setTableId(event.target.value)}
        >
          <option value="">{messages.unassigned}</option>
          {tables.map((table) => (
            <option key={table.id} value={table.id}>
              {tableNames.get(table.id)}
            </option>
          ))}
        </select>
      </div>
      <DialogFooter className="sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          className="text-destructive"
          onClick={onRemove}
        >
          <Trash2 aria-hidden="true" className="size-4" />
          {messages.removeGuest}
        </Button>
        <Button type="submit" disabled={!name.trim()}>
          {messages.save}
        </Button>
      </DialogFooter>
    </form>
  )
}

type TableProps = {
  table: TableWithGuests
  name: string
  index: number
  tableCount: number
  messages: Messages
  onSave: (table: SeatingTable) => void
  onMove: (index: number) => void
  onRemove: () => void
}

export function TableDialog({
  table,
  name,
  index,
  tableCount,
  messages,
  onSave,
  onMove,
  onRemove,
}: TableProps) {
  const [draftName, setDraftName] = useState(table.name)
  const [capacity, setCapacity] = useState(String(table.capacity))
  const [shape, setShape] = useState(table.shape)
  const seats = Number(capacity)
  const valid = Number.isSafeInteger(seats) && seats >= 1

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (valid)
          onSave({
            id: table.id,
            number: table.number,
            name: draftName.trim(),
            capacity: seats,
            shape,
          })
      }}
    >
      <DialogHeader className="text-start sm:text-start">
        <DialogTitle>{messages.tableDetails}</DialogTitle>
        <DialogDescription>{messages.removeTableHint}</DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        <Label htmlFor="seating-table-name">{messages.tableName}</Label>
        <Input
          id="seating-table-name"
          placeholder={name}
          value={draftName}
          onChange={(event) => setDraftName(event.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label htmlFor="seating-table-capacity">{messages.capacity}</Label>
          <Input
            id="seating-table-capacity"
            type="number"
            min="1"
            step="1"
            value={capacity}
            onChange={(event) => setCapacity(event.target.value)}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="seating-table-shape">{messages.shape}</Label>
          <select
            id="seating-table-shape"
            className={selectClass}
            value={shape}
            onChange={(event) =>
              setShape(event.target.value === "round" ? "round" : "rectangle")
            }
          >
            <option value="round">{messages.round}</option>
            <option value="rectangle">{messages.rectangle}</option>
          </select>
        </div>
      </div>
      <div className="grid gap-2">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={index === 0}
            onClick={() => onMove(index - 1)}
          >
            <ArrowUp aria-hidden="true" className="size-4" />
            {messages.moveEarlier}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={index === tableCount - 1}
            onClick={() => onMove(index + 1)}
          >
            <ArrowDown aria-hidden="true" className="size-4" />
            {messages.moveLater}
          </Button>
        </div>
        {table.guests.length ? (
          <ul
            aria-label={messages.guestList}
            className="flex max-h-24 flex-wrap gap-1 overflow-auto"
          >
            {table.guests.map((guest) => (
              <li
                key={guest.id}
                className="max-w-full rounded-md bg-muted px-2 py-1 text-xs break-words"
              >
                <bdi>{guest.name}</bdi>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">{messages.emptyTable}</p>
        )}
      </div>
      <DialogFooter className="sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          className="text-destructive"
          onClick={onRemove}
        >
          <Trash2 aria-hidden="true" className="size-4" />
          {messages.removeTable}
        </Button>
        <Button type="submit" disabled={!valid}>
          {messages.save}
        </Button>
      </DialogFooter>
    </form>
  )
}
