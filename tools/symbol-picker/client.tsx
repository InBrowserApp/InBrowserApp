import { useMemo, useRef, useState } from "react"
import { ToolPanelCard } from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Check, Search, X } from "@workspace/ui/icons"
import { categories, matches, type Category, type Entry } from "./core/symbols"
import type english from "./messages/en.json"

export default function SymbolPicker({
  catalog,
  messages: m,
}: {
  catalog: Entry[]
  messages: typeof english
}) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<Category>("popular")
  const [selection, setSelection] = useState<{
    item: Entry
    ok: boolean
  } | null>(null)
  const [focused, setFocused] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const request = useRef(0)
  const items = useMemo(
    () => matches(catalog, category, query),
    [catalog, category, query]
  )
  function search(value: string) {
    request.current++
    setQuery(value)
    setSelection(null)
    setFocused(0)
  }
  async function copy(item: Entry) {
    const id = ++request.current
    let ok = true
    try {
      await navigator.clipboard.writeText(item.glyph)
    } catch {
      ok = false
    }
    if (id === request.current) setSelection({ item, ok })
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <form
        role="search"
        className="relative"
        onSubmit={(e) => {
          e.preventDefault()
          grid.current?.querySelector("button")?.focus()
        }}
      >
        <Search
          aria-hidden
          className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          className="h-11 ps-9 pe-11 [&::-webkit-search-cancel-button]:hidden"
          ref={input}
          autoComplete="off"
          spellCheck={false}
          aria-label={m.search}
          placeholder={m.placeholder}
          value={query}
          maxLength={100}
          onChange={(e) => search(e.target.value)}
        />
        {query && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={m.clear}
            className="absolute end-1 top-1/2 -translate-y-1/2"
            onClick={() => {
              search("")
              input.current?.focus()
            }}
          >
            <X />
          </Button>
        )}
      </form>
      <div className="flex flex-wrap gap-2">
        {categories.map((key) => {
          const selected = !query.trim() && category === key
          return (
            <Button
              type="button"
              key={key}
              aria-pressed={selected}
              variant={selected ? "default" : "outline"}
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => {
                search("")
                setCategory(key)
              }}
            >
              {m[key]}
            </Button>
          )
        })}
      </div>
      <ToolPanelCard className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b p-4 text-sm">
          <h2 className="font-semibold" aria-live="polite">
            {query.trim() ? m.results : m[category]} ({items.length})
          </h2>
          <p className="text-muted-foreground">{m.hint}</p>
        </div>
        {items.length === 0 ? (
          <p className="p-6 text-center text-muted-foreground">{m.empty}</p>
        ) : (
          <div
            ref={grid}
            role="group"
            aria-label={m.results}
            dir="ltr"
            className="grid grid-cols-[repeat(auto-fill,minmax(3.5rem,1fr))] gap-1 p-2 sm:grid-cols-[repeat(auto-fill,minmax(4.25rem,1fr))] sm:gap-2 sm:p-4"
            onKeyDown={(event) => {
              const panel = event.currentTarget
              let next
              if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                const cols =
                  getComputedStyle(panel).gridTemplateColumns.split(" ").length
                next = focused + (event.key === "ArrowUp" ? -cols : cols)
              } else if (event.key === "ArrowLeft") next = focused - 1
              else if (event.key === "ArrowRight") next = focused + 1
              else if (event.key === "Home") next = 0
              else if (event.key === "End") next = items.length - 1
              else return
              event.preventDefault()
              panel.querySelectorAll("button")[next]?.focus()
            }}
          >
            {items.map((item, index) => {
              const chosen = selection?.item === item
              return (
                <button
                  key={item.glyph}
                  type="button"
                  title={item.name}
                  aria-label={item.name + " " + item.code}
                  tabIndex={focused === index ? 0 : -1}
                  onFocus={() => setFocused(index)}
                  onClick={() => void copy(item)}
                  data-selected={chosen}
                  className="relative grid min-h-17 cursor-pointer scroll-mb-44 place-items-center rounded-lg border py-2 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-[selected=true]:border-foreground data-[selected=true]:bg-muted"
                >
                  <span className="text-2xl leading-8 [font-variant-emoji:text]">
                    {item.glyph}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {item.code}
                  </span>
                  {chosen && selection.ok && (
                    <Check
                      aria-hidden
                      className="absolute end-1 top-1 size-3"
                    />
                  )}
                </button>
              )
            })}
          </div>
        )}
        <div role="status" className="sticky bottom-0 rounded-b-xl bg-card">
          {selection && (
            <div
              className={
                selection.ok
                  ? "flex items-center gap-3 border-t p-3"
                  : "flex flex-col-reverse gap-2 border-t p-3"
              }
            >
              {selection.ok ? (
                <span
                  aria-hidden
                  dir="ltr"
                  className="grid size-12 place-items-center rounded-md border text-2xl"
                >
                  {selection.item.glyph}
                </span>
              ) : (
                <input
                  readOnly
                  dir="ltr"
                  aria-label={selection.item.name}
                  className="size-12 rounded-md border bg-background text-center text-2xl"
                  value={selection.item.glyph}
                  onFocus={(e) => e.target.select()}
                  onClick={(e) => e.currentTarget.select()}
                />
              )}
              <div className="min-w-0 flex-1 text-sm">
                <div className="font-semibold">
                  {selection.item.name}{" "}
                  <bdi dir="ltr" className="font-mono">
                    {selection.item.code}
                  </bdi>
                </div>
                {selection.ok ? (
                  m.copied
                ) : (
                  <span className="text-destructive">{m.failed}</span>
                )}
              </div>
            </div>
          )}
        </div>
      </ToolPanelCard>
    </div>
  )
}
