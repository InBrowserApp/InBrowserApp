import { useId, useRef } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Search } from "@workspace/ui/icons"

import type { DateOrder } from "./core/transcript"
import type Messages from "./messages/en.json"

type Filters = {
  keyword: string
  sender: string
  from: string
  to: string
}

const noFilters: Filters = { keyword: "", sender: "", from: "", to: "" }
const selectStyle =
  "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"

type Props = {
  messages: typeof Messages
  filters: Filters
  senders: string[]
  dateOrder: DateOrder
  ambiguous: boolean
  invalidRange: boolean
  onFilters: (filters: Filters) => void
  onDateOrder: (order: DateOrder) => void
}

function ChatControls({
  messages,
  filters,
  senders,
  dateOrder,
  ambiguous,
  invalidRange,
  onFilters,
  onDateOrder,
}: Props) {
  const id = useId()
  const search = useRef<HTMLInputElement>(null)
  const labelStyle = "grid min-w-0 gap-1.5 text-sm font-medium"
  const hasFilters = Object.values(filters).some(Boolean)

  return (
    <div className="grid gap-3 border-b border-border p-3 sm:px-5 sm:py-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-[minmax(0,1.45fr)_repeat(3,minmax(0,1fr))]">
        <label className={labelStyle + " col-span-2 md:col-span-1"}>
          {messages.keyword}
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-3 top-3 size-4 text-muted-foreground"
            />
            <Input
              ref={search}
              type="search"
              className="h-10 bg-background ps-9"
              placeholder={messages.search}
              value={filters.keyword}
              onChange={(event) =>
                onFilters({ ...filters, keyword: event.target.value })
              }
            />
          </div>
        </label>
        <label className={labelStyle + " col-span-2 md:col-span-1"}>
          {messages.sender}
          <select
            className={selectStyle + " truncate"}
            value={filters.sender}
            onChange={(event) =>
              onFilters({ ...filters, sender: event.target.value })
            }
          >
            <option value="">{messages.allSenders}</option>
            {senders.map((sender) => (
              <option dir="auto" key={sender} value={sender}>
                {sender}
              </option>
            ))}
          </select>
        </label>
        <label className={labelStyle + " max-[360px]:col-span-2"}>
          {messages.from}
          <Input
            type="date"
            className="h-10 bg-background"
            value={filters.from}
            onChange={(event) =>
              onFilters({ ...filters, from: event.target.value })
            }
          />
        </label>
        <label className={labelStyle + " max-[360px]:col-span-2"}>
          {messages.to}
          <Input
            type="date"
            className="h-10 bg-background"
            value={filters.to}
            aria-invalid={invalidRange || undefined}
            aria-describedby={invalidRange ? id : undefined}
            onChange={(event) =>
              onFilters({ ...filters, to: event.target.value })
            }
          />
        </label>
      </div>
      {(ambiguous || hasFilters) && (
        <div className="flex flex-wrap items-end justify-between gap-2">
          {ambiguous && (
            <label className={labelStyle}>
              {messages.dateOrder}
              <select
                className={selectStyle}
                value={dateOrder}
                onChange={(event) =>
                  onDateOrder(event.target.value as DateOrder)
                }
              >
                <option value="dayFirst">{messages.dayFirst}</option>
                <option value="monthFirst">{messages.monthFirst}</option>
              </select>
            </label>
          )}
          {invalidRange && (
            <p id={id} className="text-sm text-destructive">
              {messages.invalidRange}
            </p>
          )}
          {hasFilters && (
            <Button
              className="ms-auto"
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                onFilters(noFilters)
                search.current?.focus()
              }}
            >
              {messages.reset}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

export { ChatControls, noFilters }
export type { Filters }
