import { useCallback, useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import {
  ChevronLeft,
  ChevronRight,
  Columns2,
  Eye,
  Text,
} from "@workspace/ui/icons"
import { diffPageText } from "./core/text-changes"
import type { PairPreview } from "./pdf"
import type { Messages, PagePair, Session } from "./types"

const statuses = ["changed", "added", "removed", "same"] as const
const modes = [
  { key: "sideBySide", icon: Columns2 },
  { key: "highlights", icon: Eye },
  { key: "textChanges", icon: Text },
] as const

function label(pair: PagePair, messages: Messages) {
  return messages.pagePair
    .replace("{original}", String(pair.original ?? "–"))
    .replace("{revised}", String(pair.revised ?? "–"))
    .replace("{status}", messages[pair.status])
}

export function Comparison({
  session,
  messages,
}: {
  session: Session
  messages: Messages
}) {
  const { pairs } = session
  const firstChange = pairs.findIndex((pair) => pair.status !== "same")
  const [selected, setSelected] = useState(Math.max(0, firstChange))
  const [changesOnly, setChangesOnly] = useState(false)
  const shown = pairs
    .map((pair, index) => ({ pair, index }))
    .filter(({ pair }) => !changesOnly || pair.status !== "same")
  const position = shown.findIndex(({ index }) => index === selected)
  const pair = shown[position]!.pair
  const [loaded, setLoaded] = useState<{
    pair: PagePair
    preview: PairPreview | null
  }>()
  const preview = loaded?.pair === pair ? loaded.preview : undefined

  useEffect(() => {
    const request = new AbortController()
    void import("./pdf")
      .then(({ readPair }) => readPair(session, pair, request.signal))
      .catch(() => null)
      .then((value) => {
        if (!request.signal.aborted) setLoaded({ pair, preview: value })
      })
    return () => request.abort()
  }, [session, pair])

  const counts = { added: 0, removed: 0, changed: 0, same: 0 }
  for (const item of pairs) counts[item.status]++
  return (
    <section
      className="flex min-w-0 flex-col gap-3"
      aria-label={messages.pages}
    >
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-muted-foreground">
        {statuses.map((status) => (
          <span key={status} className="inline-flex items-baseline gap-1.5">
            {messages[status]}{" "}
            <strong className="font-medium text-foreground tabular-nums">
              {counts[status]}
            </strong>
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border bg-card p-2 sm:p-3">
        <div className="flex min-w-0 grow basis-72 items-center gap-1 sm:max-w-sm">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-10 shrink-0"
            aria-label={messages.previous}
            disabled={position === 0}
            onClick={() => setSelected(shown[position - 1]!.index)}
          >
            <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
          </Button>
          <select
            aria-label={messages.pages}
            value={selected}
            onChange={(event) => setSelected(Number(event.currentTarget.value))}
            className="h-10 min-w-0 flex-1 rounded-md border bg-background px-2 text-sm"
          >
            {shown.map(({ pair, index }) => (
              <option key={index} value={index}>
                {label(pair, messages)}
              </option>
            ))}
          </select>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-10 shrink-0"
            aria-label={messages.next}
            disabled={position === shown.length - 1}
            onClick={() => setSelected(shown[position + 1]!.index)}
          >
            <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
          </Button>
        </div>
        {firstChange !== -1 && (
          <label className="flex min-h-10 max-w-full items-center gap-2 px-2 text-sm">
            <input
              type="checkbox"
              className="size-4 shrink-0 accent-primary"
              checked={changesOnly}
              onChange={(event) => {
                const checked = event.currentTarget.checked
                if (checked && pair.status === "same") setSelected(firstChange)
                setChangesOnly(checked)
              }}
            />
            {messages.changesOnly}
          </label>
        )}
      </div>
      <PairViews pair={pair} preview={preview} messages={messages} />
    </section>
  )
}

function PairViews({
  pair,
  preview,
  messages,
}: {
  pair: PagePair
  preview: PairPreview | null | undefined
  messages: Messages
}) {
  const original = pair.original
    ? messages.originalPage.replace("{page}", String(pair.original))
    : messages.original
  const revised = pair.revised
    ? messages.revisedPage.replace("{page}", String(pair.revised))
    : messages.revised
  return (
    <Tabs
      defaultValue="sideBySide"
      dir={document.documentElement.dir === "rtl" ? "rtl" : "ltr"}
      className="min-w-0"
    >
      <TabsList className="flex w-full max-w-full flex-wrap gap-1 group-data-[orientation=horizontal]/tabs:h-auto sm:w-fit">
        {modes.map(({ key, icon: Icon }) => (
          <TabsTrigger
            key={key}
            value={key}
            className="h-auto min-h-11 min-w-0 flex-[1_1_min-content] flex-col self-stretch px-2 whitespace-normal sm:flex-none sm:flex-row"
          >
            <Icon aria-hidden="true" />
            <span className="min-w-0 wrap-break-word">{messages[key]}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {!preview ? (
        <p
          role="status"
          className="rounded-xl border bg-card px-4 py-8 text-center text-sm text-muted-foreground"
        >
          {preview === null ? messages.previewError : messages.loading}
        </p>
      ) : (
        <>
          <TabsContent
            value="sideBySide"
            className="grid min-w-0 items-start gap-3 sm:grid-cols-2"
          >
            <PageCard
              title={original}
              image={preview.original?.image}
              empty={messages.noPage}
            />
            <PageCard
              title={revised}
              image={preview.revised?.image}
              empty={messages.noPage}
            />
          </TabsContent>
          <TabsContent value="highlights">
            <PageCard
              title={messages.highlights}
              image={preview.mask}
              empty={messages.noVisualChanges}
            />
          </TabsContent>
          <TabsContent value="textChanges">
            <TextChanges
              before={preview.original?.text ?? ""}
              after={preview.revised?.text ?? ""}
              messages={messages}
            />
          </TabsContent>
        </>
      )}
    </Tabs>
  )
}

function PageCard({
  title,
  image,
  empty,
}: {
  title: string
  image?: HTMLCanvasElement
  empty: string
}) {
  const mount = useCallback(
    (node: HTMLDivElement | null) => {
      if (node && image) node.replaceChildren(image)
    },
    [image]
  )
  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0">
      <CardHeader className="px-4 py-3">
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <div className="grid min-h-28 grid-cols-1 place-items-center border-t bg-muted/50 p-3 sm:p-5">
        {image ? (
          <div
            role="img"
            aria-label={title}
            ref={mount}
            className="flex w-full min-w-0 justify-center [&>canvas]:block [&>canvas]:h-auto [&>canvas]:max-h-[46rem] [&>canvas]:max-w-full [&>canvas]:object-contain [&>canvas]:shadow-sm"
          />
        ) : (
          <p className="text-sm text-muted-foreground">{empty}</p>
        )}
      </div>
    </Card>
  )
}

function TextChanges({
  before,
  after,
  messages,
}: {
  before: string
  after: string
  messages: Messages
}) {
  if (before === after) {
    return (
      <p
        role="status"
        className="rounded-xl border bg-card px-4 py-8 text-center text-sm text-muted-foreground"
      >
        {before ? messages.noTextChanges : messages.noText}
      </p>
    )
  }
  const changes = diffPageText(before, after)
  return (
    <pre
      dir="auto"
      className="min-w-0 rounded-xl border bg-card p-4 text-sm leading-7 wrap-anywhere whitespace-pre-wrap [&>del+ins]:ms-1"
    >
      {changes.map((change, index) =>
        change.added ? (
          <ins
            key={index}
            className="rounded-sm bg-emerald-100 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-100"
          >
            {change.value}
          </ins>
        ) : change.removed ? (
          <del
            key={index}
            className="rounded-sm bg-rose-100 text-rose-950 dark:bg-rose-950 dark:text-rose-100"
          >
            {change.value}
          </del>
        ) : (
          <span key={index}>{change.value}</span>
        )
      )}
    </pre>
  )
}
