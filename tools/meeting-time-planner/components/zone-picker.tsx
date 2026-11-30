import { useState, type Ref } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/ui/popover"
import { ChevronDown, Plus, Search } from "@workspace/ui/icons"
import type catalog from "../messages/en.json"
import { zoneSearchKey, type ZoneOption } from "../zones"

export function ZonePicker({
  zone,
  options,
  buttonRef,
  messages: m,
  onChange,
}: {
  zone?: string
  options: readonly ZoneOption[]
  buttonRef?: Ref<HTMLButtonElement>
  messages: Pick<typeof catalog, "zone" | "searchZone" | "addZone" | "noZones">
  onChange: (zone: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const selected = options.find((option) => option.value === zone)
  const terms = zoneSearchKey(query).trim().split(/\s+/)
  const choices = open
    ? options.filter(({ search }) =>
        terms.every((term) => search.includes(term))
      )
    : []

  function select(value: string) {
    onChange(value)
    setOpen(false)
    setQuery("")
  }

  return (
    <Popover
      open={open}
      onOpenChange={(value) => {
        setOpen(value)
        if (!value) setQuery("")
      }}
    >
      <PopoverTrigger asChild>
        {zone ? (
          <Button
            type="button"
            variant="outline"
            className="h-10 w-full min-w-0 justify-between gap-2 px-2.5"
            aria-label={`${m.zone} ${selected?.name ?? zone}`}
          >
            <bdi
              className="min-w-0 truncate"
              title={selected?.identifier ?? zone}
            >
              {selected?.name ?? zone}
            </bdi>
            <ChevronDown
              aria-hidden="true"
              className="shrink-0 text-muted-foreground"
            />
          </Button>
        ) : (
          <Button
            ref={buttonRef}
            type="button"
            variant="outline"
            className="h-auto min-h-10 self-start whitespace-normal"
          >
            <Plus aria-hidden="true" data-icon="inline-start" />
            {m.addZone}
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent
        align="start"
        collisionPadding={12}
        aria-label={m.searchZone}
        className="flex max-h-(--radix-popover-content-available-height) w-[min(22rem,calc(100vw-2rem))] flex-col gap-2 p-2"
      >
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute start-2.5 top-2.5 size-4 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label={m.searchZone}
            placeholder={m.searchZone}
            className="ps-8"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.nativeEvent.isComposing &&
                choices.length === 1
              )
                select(choices[0]!.value)
            }}
          />
        </div>
        {choices.length ? (
          <ul className="max-h-64 overflow-auto">
            {choices.map(({ value, identifier, name }) => (
              <li key={value}>
                <Button
                  type="button"
                  variant={value === zone ? "secondary" : "ghost"}
                  className="h-auto min-h-10 w-full min-w-0 flex-col items-start gap-0 py-1 text-start"
                  onClick={() => select(value)}
                >
                  <bdi className="wrap-anywhere">{name}</bdi>
                  {identifier.includes("/") && (
                    <bdi className="text-xs font-normal wrap-anywhere text-muted-foreground">
                      {identifier}
                    </bdi>
                  )}
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status" className="px-2 py-3 text-sm text-muted-foreground">
            {m.noZones}
          </p>
        )}
      </PopoverContent>
    </Popover>
  )
}
