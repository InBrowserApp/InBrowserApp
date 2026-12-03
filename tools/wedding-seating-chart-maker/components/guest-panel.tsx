import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  ChevronRight,
  GripVertical,
  Plus,
  Search,
  Upload,
} from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { format } from "../model"
import type { Guest, Messages } from "../model"

export const GUEST_DRAG_TYPE = "application/x-seating-chart-guest"

export type GuestFilter = "all" | "unassigned"

type Props = {
  guests: Guest[]
  tableNames: Map<string, string>
  messages: Messages
  filter: GuestFilter
  query: string
  number: Intl.NumberFormat
  onSearch: (value: string) => void
  searchRef: React.RefObject<HTMLInputElement | null>
  onFilter: (filter: GuestFilter) => void
  onAdd: (name: string) => void
  onEdit: (guest: Guest) => void
  onImport: () => void
}

export function GuestPanel({
  guests,
  tableNames,
  messages,
  filter,
  query,
  number,
  onSearch,
  searchRef,
  onFilter,
  onAdd,
  onEdit,
  onImport,
}: Props) {
  const [name, setName] = useState("")
  const visible = guests.filter(
    (guest) =>
      (filter === "all" || !guest.tableId) &&
      guest.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
  )

  return (
    <section
      className="min-w-0 overflow-hidden rounded-xl border bg-card"
      aria-labelledby="seating-guests"
    >
      <div className="flex flex-col gap-3 border-b p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="seating-guests"
            className="font-heading text-base font-semibold"
          >
            {messages.guestList}{" "}
            <span className="ms-1 text-sm font-normal text-muted-foreground">
              {number.format(guests.length)}
            </span>
          </h2>
          <Button type="button" size="sm" variant="outline" onClick={onImport}>
            <Upload aria-hidden="true" className="size-4" />
            {messages.importGuests}
          </Button>
        </div>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            if (!name.trim()) return
            onAdd(name.trim())
            setName("")
            onSearch("")
          }}
        >
          <Input
            aria-label={messages.guestName}
            placeholder={messages.guestName}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <Button
            type="submit"
            size="icon"
            variant="secondary"
            aria-label={messages.addGuest}
            title={messages.addGuest}
          >
            <Plus aria-hidden="true" className="size-4" />
          </Button>
        </form>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            ref={searchRef}
            className="ps-9"
            type="search"
            aria-label={messages.searchGuests}
            placeholder={messages.searchGuests}
            value={query}
            onChange={(event) => onSearch(event.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "unassigned"] as const).map((value) => (
            <Button
              key={value}
              type="button"
              size="sm"
              variant={filter === value ? "secondary" : "ghost"}
              aria-pressed={filter === value}
              onClick={() => onFilter(value)}
              className="h-auto min-h-8 px-2.5 py-1 text-start whitespace-normal"
            >
              {value === "all" ? messages.allGuests : messages.unassigned}
            </Button>
          ))}
        </div>
      </div>
      {visible.length ? (
        <ul className="max-h-52 divide-y overflow-auto sm:max-h-96">
          {visible.map((guest) => (
            <li key={guest.id}>
              <button
                type="button"
                className="group flex w-full cursor-grab items-center gap-2 px-4 py-2.5 text-start hover:bg-accent focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:cursor-grabbing"
                aria-label={format(messages.chooseTable, { name: guest.name })}
                aria-describedby={`seating-guest-status-${guest.id}`}
                draggable
                onClick={() => onEdit(guest)}
                onDragStart={(event) => {
                  event.dataTransfer.setData(GUEST_DRAG_TYPE, guest.id)
                  event.dataTransfer.effectAllowed = "move"
                }}
              >
                <GripVertical
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    <bdi>{guest.name}</bdi>
                  </span>
                  <span
                    id={`seating-guest-status-${guest.id}`}
                    className={cn(
                      "block truncate text-xs",
                      guest.tableId
                        ? "text-muted-foreground"
                        : "text-amber-800 dark:text-amber-300"
                    )}
                  >
                    <bdi>
                      {guest.tableId
                        ? tableNames.get(guest.tableId)
                        : messages.unassigned}
                    </bdi>
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground rtl:rotate-180"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="p-4 text-sm text-muted-foreground">
          {guests.length ? messages.noMatches : messages.noGuests}
        </p>
      )}
    </section>
  )
}
