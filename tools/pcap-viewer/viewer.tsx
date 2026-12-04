import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { ChevronLeft, ChevronRight, Search } from "@workspace/ui/icons"
import type { Capture } from "./capture"
import { maxPackets } from "./capture"
import { absoluteTime, ConversationTable, PacketTable } from "./tables"
import type { Messages } from "./types"

const pageSize = 25
const emptyProtocol = "unknown"
const allProtocols = "all"

type View = "packets" | "conversations"

export function Viewer({
  capture,
  lang,
  messages: m,
}: {
  capture: Capture
  lang: string
  messages: Messages
}) {
  const [view, setView] = useState<View>("packets")
  const [query, setQuery] = useState("")
  const [protocol, setProtocol] = useState(allProtocols)
  const [requestedPage, setPage] = useState(0)
  const scroll = useRef<HTMLDivElement>(null)
  const term = useDeferredValue(query.trim().toLowerCase())
  const number = useMemo(() => new Intl.NumberFormat(lang), [lang])
  const packetView = view === "packets"
  const protocols = useMemo(
    () =>
      [
        ...new Set(
          capture.packets.map((packet) => packet.protocol ?? emptyProtocol)
        ),
      ].sort(),
    [capture]
  )
  const filtered = useMemo(() => {
    const matches = (
      kind: string | null,
      first: string | null,
      second: string | null
    ) =>
      (protocol === allProtocols || protocol === (kind ?? emptyProtocol)) &&
      (!term || Boolean(first?.includes(term) || second?.includes(term)))
    return packetView
      ? {
          kind: "packets" as const,
          rows: capture.packets.filter((p) =>
            matches(p.protocol, p.source, p.destination)
          ),
        }
      : {
          kind: "conversations" as const,
          rows: capture.conversations.filter((c) =>
            matches(c.protocol, c.first, c.second)
          ),
        }
  }, [capture, packetView, protocol, term])
  const total = filtered.rows.length
  const page = Math.min(
    requestedPage,
    Math.max(Math.ceil(total / pageSize) - 1, 0)
  )
  const start = page * pageSize
  const end = Math.min(start + pageSize, total)

  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = 0
  }, [page, view, protocol, term])

  return (
    <Tabs
      value={view}
      onValueChange={(next) => {
        setView(next as View)
        setPage(0)
      }}
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="min-h-0 flex-1 gap-0"
    >
      <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b px-3 py-2 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{capture.format}</span>
        <span>
          {m.summary
            .replace("{packets}", number.format(capture.packets.length))
            .replace("{interfaces}", number.format(capture.interfaces))}
        </span>
        {capture.firstTimestamp !== null && (
          <span className="sm:ms-auto">
            {m.started}{" "}
            <bdi dir="ltr" className="ms-1 font-mono text-xs whitespace-nowrap">
              {absoluteTime(capture.firstTimestamp)}
            </bdi>
          </span>
        )}
      </div>
      {capture.limited && (
        <p
          role="status"
          className="shrink-0 border-b bg-muted/60 px-3 py-2 text-sm"
        >
          {m.limited.replace("{limit}", number.format(maxPackets))}
        </p>
      )}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
        <TabsList className="max-w-full">
          <TabsTrigger value="packets" className="min-w-0 whitespace-normal">
            {m.packets}
          </TabsTrigger>
          <TabsTrigger
            value="conversations"
            className="min-w-0 whitespace-normal"
          >
            {m.conversations}
          </TabsTrigger>
        </TabsList>
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto">
          <div
            dir={query ? "ltr" : undefined}
            className="relative min-w-36 flex-1 sm:w-60"
          >
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-2.5 top-2.5 size-4 text-muted-foreground"
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(0)
              }}
              aria-label={m.search}
              placeholder={m.search}
              className="h-9 ps-8"
            />
          </div>
          <select
            aria-label={m.protocol}
            value={protocol}
            onChange={(event) => {
              setProtocol(event.target.value)
              setPage(0)
            }}
            className="h-9 max-w-full rounded-md border bg-background px-2 text-sm"
          >
            <option value={allProtocols}>{m.allProtocols}</option>
            {protocols.map((p) => (
              <option key={p} value={p}>
                {p === emptyProtocol ? m.unknown : p}
              </option>
            ))}
          </select>
        </div>
      </div>
      <TabsContent key={view} value={view} className="flex min-h-0 flex-col">
        <div
          ref={scroll}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard users can scroll the capture table.
          tabIndex={0}
          role="region"
          aria-label={m[view]}
          className="min-h-0 flex-1 overflow-auto border-0 focus-visible:outline-ring"
        >
          {total ? (
            filtered.kind === "packets" ? (
              <PacketTable
                rows={filtered.rows.slice(start, end)}
                number={number}
                firstTimestamp={capture.firstTimestamp}
                messages={m}
              />
            ) : (
              <ConversationTable
                rows={filtered.rows.slice(start, end)}
                number={number}
                messages={m}
              />
            )
          ) : (
            <p className="p-4 text-muted-foreground">
              {!capture.packets.length
                ? m.empty
                : !packetView && !capture.conversations.length
                  ? m.noConversations
                  : m.noMatches}
            </p>
          )}
        </div>
        {total > 0 && (
          <div className="flex shrink-0 items-center justify-between gap-2 border-t px-3 py-2">
            <p
              role="status"
              className="text-sm text-muted-foreground tabular-nums"
            >
              {m.range
                .replace("{first}", number.format(start + 1))
                .replace("{last}", number.format(end))
                .replace("{total}", number.format(total))}
            </p>
            <div className="flex items-center gap-1">
              <DocumentIconButton
                label={m.previous}
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
              </DocumentIconButton>
              <DocumentIconButton
                label={m.next}
                disabled={end >= total}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
              </DocumentIconButton>
            </div>
          </div>
        )}
      </TabsContent>
    </Tabs>
  )
}
