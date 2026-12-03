import { useId, useState } from "react"
import { Search } from "@workspace/ui/icons"
import type { Messages } from "./types"

export function HeaderView({
  cards,
  messages: m,
}: {
  cards: string[]
  messages: Messages
}) {
  const [query, setQuery] = useState("")
  const id = useId()
  const needle = query.trim().toLowerCase()
  const matching = needle
    ? cards.filter((card) => card.toLowerCase().includes(needle))
    : cards

  return (
    <>
      <div className="flex shrink-0 items-center gap-2 border-b px-3 py-2">
        <Search aria-hidden="true" className="size-4 text-muted-foreground" />
        <label htmlFor={id} className="sr-only">
          {m.filter}
        </label>
        <input
          id={id}
          value={query}
          type="search"
          placeholder={m.filter}
          onChange={(event) => setQuery(event.target.value)}
          className="h-8 min-w-0 flex-1 bg-background px-1 text-sm"
        />
      </div>
      {matching.length ? (
        <pre
          aria-label={m.header}
          role="region"
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Header cards must retain columns and remain scrollable by keyboard.
          tabIndex={0}
          dir="ltr"
          className="min-h-0 flex-1 overflow-auto overscroll-contain p-3 font-mono text-xs leading-relaxed"
        >
          {matching.join("\n")}
        </pre>
      ) : (
        <p role="status" className="p-4 text-sm text-muted-foreground">
          {m.noResults}
        </p>
      )}
    </>
  )
}
