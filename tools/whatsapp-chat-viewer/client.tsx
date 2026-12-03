import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { useEffect, useMemo, useRef, useState } from "react"
import { createPortal, flushSync } from "react-dom"

import { Button } from "@workspace/ui/components/ui/button"
import { FileText, Printer, Search, Upload } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { ChatControls, noFilters } from "./chat-controls"
import type { Filters } from "./chat-controls"
import { Conversation } from "./conversation"
import { openExport } from "./core/open-export"
import { dateOf, preferredDateOrder, readTranscript } from "./core/transcript"
import type { DateOrder, Transcript } from "./core/transcript"
import { OpenPanel } from "./open-panel"
import { Pagination } from "./pagination"
import type Messages from "./messages/en.json"
import "./print.css"

type Catalog = typeof Messages
type Chat = Transcript & { title: string }
type Props = { lang: string; messages: Catalog }
const pageSize = 100
const sampleHeaders = [
  "2026-09-10, 16:20 - Alex",
  "2026-09-10, 16:23 - Sam",
  "2026-09-10, 16:25 - Maya",
  "2026-09-11, 12:05 - Alex",
  "2026-09-11, 12:07 - Sam",
  "2026-09-12, 10:58 - Maya",
  "2026-09-12, 11:01 - Alex",
]

function Client({ lang, messages }: Props) {
  const fileInput = useRef<HTMLInputElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const results = useRef<HTMLDivElement>(null)
  const [chat, setChat] = useState<Chat | null>(null)
  const [filters, setFilters] = useState<Filters>(noFilters)
  const [order, setOrder] = useState<DateOrder>("dayFirst")
  const [page, setPage] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<
    "noTranscript" | "unrecognized" | "readError" | null
  >(null)
  const [printing, setPrinting] = useState(false)

  useEffect(() => {
    if (chat) title.current?.focus({ preventScroll: true })
  }, [chat])

  useEffect(() => {
    const onAfterPrint = () => setPrinting(false)
    window.addEventListener("afterprint", onAfterPrint)
    return () => window.removeEventListener("afterprint", onAfterPrint)
  }, [])

  const senders = useMemo(() => {
    const values = new Set<string>()
    for (const message of chat?.messages ?? [])
      if (message.sender) values.add(message.sender)
    return [...values].sort(new Intl.Collator(lang).compare)
  }, [chat, lang])

  const keyword = useMemo(() => {
    const query = filters.keyword.trim().replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")
    return query ? new RegExp(`(${query})`, "iu") : undefined
  }, [filters.keyword])
  const invalidRange = Boolean(
    filters.from && filters.to && filters.from > filters.to
  )
  const matched = useMemo(() => {
    if (invalidRange || !chat) return []
    const { sender, from, to } = filters
    return chat.messages.filter((message) => {
      if (sender && message.sender !== sender) return false
      if (keyword && !keyword.test(message.text)) return false
      if (!from && !to) return true
      const date = dateOf(message, order)
      return (!from || date >= from) && (!to || date <= to)
    })
  }, [chat, filters, invalidRange, keyword, order])

  const start = page * pageSize
  const end = Math.min(start + pageSize, matched.length)
  const numbers = new Intl.NumberFormat(lang)
  const count = messages.count
    .replace("{shown}", numbers.format(matched.length))
    .replace("{total}", numbers.format(chat?.messages.length ?? 0))

  function showChat(next: Transcript, name: string) {
    setChat({ ...next, title: name })
    setOrder(next.dateOrder)
    setFilters(noFilters)
    setPage(0)
    setError(null)
  }

  async function loadFile(file: File) {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      const next = await openExport(
        file,
        preferredDateOrder(navigator.language || lang)
      )
      if (typeof next === "string") setError(next)
      else showChat(next, file.name)
    } catch {
      setError("readError")
    } finally {
      setBusy(false)
    }
  }

  function loadSample() {
    const lines = sampleHeaders.map(
      (header, index) => `${header}: ${messages.sampleMessages[index]}`
    )
    showChat(readTranscript(lines.join("\n"), "dayFirst"), messages.sampleTitle)
  }

  function print() {
    flushSync(() => setPrinting(true))
    window.print()
  }

  function changePage(next: number) {
    setPage(next)
    results.current?.focus()
  }

  const pagination = matched.length > pageSize && (
    <Pagination
      messages={messages}
      numbers={numbers}
      start={start}
      end={end}
      total={matched.length}
      onPrevious={() => changePage(page - 1)}
      onNext={() => changePage(page + 1)}
    />
  )

  return (
    <section
      aria-label={messages.open}
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-xs",
        dragging && "border-teal-600 ring-2 ring-teal-500/25"
      )}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        setDragging(true)
      }}
      onDragLeave={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setDragging(false)
        }
      }}
      onDrop={(event) => {
        event.preventDefault()
        setDragging(false)
        const file = event.dataTransfer.files[0]
        if (file) void loadFile(file)
      }}
    >
      <input
        hidden
        ref={fileInput}
        type="file"
        aria-label={messages.open}
        accept=".txt,.zip,text/plain,application/zip"
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ""
          if (file) void loadFile(file)
        }}
      />
      {chat ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-3 sm:px-5 sm:py-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <FileText
              aria-hidden="true"
              className="size-5 shrink-0 text-teal-700 dark:text-teal-300"
            />
            <h2
              ref={title}
              tabIndex={-1}
              className="text-base font-semibold [overflow-wrap:anywhere] break-words"
              dir="auto"
            >
              {chat.title}
            </h2>
          </div>
          <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInput.current?.click()}
              disabled={busy}
            >
              <Upload aria-hidden="true" data-icon="inline-start" />
              {messages.replace}
            </Button>
            <ToolCopyButton
              value={() =>
                matched
                  .map((entry) => {
                    const head = [
                      dateOf(entry, order),
                      entry.time,
                      entry.sender,
                    ]
                      .filter(Boolean)
                      .join(" ")
                    return `${head} — ${entry.text}`
                  })
                  .join("\n\n")
              }
              copyLabel={messages.copyText}
              copiedLabel={messages.copiedText}
              failedLabel={messages.copyTextFailed}
              disabled={!matched.length}
            />
            <Button type="button" onClick={print} disabled={!matched.length}>
              <Printer aria-hidden="true" data-icon="inline-start" />
              {messages.print}
            </Button>
          </div>
        </div>
      ) : (
        <OpenPanel
          busy={busy}
          messages={messages}
          onOpen={() => fileInput.current?.click()}
          onSample={loadSample}
        />
      )}
      {busy && (
        <p className="px-4 py-2 text-sm text-muted-foreground" role="status">
          {messages.reading}
        </p>
      )}
      {error && (
        <p className="px-4 py-2 text-sm text-destructive" role="alert">
          {messages[error]}
        </p>
      )}
      {chat && (
        <>
          <ChatControls
            messages={messages}
            filters={filters}
            senders={senders}
            dateOrder={order}
            ambiguous={chat.ambiguous}
            invalidRange={invalidRange}
            onFilters={(next) => {
              setFilters(next)
              setPage(0)
            }}
            onDateOrder={(next) => {
              setOrder(next)
              setPage(0)
            }}
          />
          <div
            ref={results}
            tabIndex={-1}
            className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:px-5"
          >
            <p
              role="status"
              className="text-xs font-medium text-muted-foreground"
            >
              {count}
            </p>
            {pagination}
          </div>
          <div className="bg-muted/45 px-3 py-4 sm:px-5 sm:py-5">
            {matched.length ? (
              <Conversation
                lang={lang}
                messages={matched.slice(start, end)}
                dateOrder={order}
                keyword={keyword}
              />
            ) : (
              <p className="flex min-h-32 flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
                <Search aria-hidden="true" className="size-5" />
                {messages.empty}
              </p>
            )}
          </div>
          {pagination && (
            <div className="border-t border-border px-3 py-2.5">
              {pagination}
            </div>
          )}
          {printing &&
            createPortal(
              <article className="whatsapp-chat-print hidden print:block">
                <h1
                  dir="auto"
                  className="mb-2 text-xl font-semibold [overflow-wrap:anywhere]"
                >
                  {chat.title}
                </h1>
                <p className="mb-4 text-sm text-neutral-700">{count}</p>
                <Conversation
                  lang={lang}
                  messages={matched}
                  dateOrder={order}
                />
              </article>,
              document.body
            )}
        </>
      )}
    </section>
  )
}

export default Client
