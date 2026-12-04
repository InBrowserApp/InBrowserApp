import { useEffect, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ChevronLeft } from "@workspace/ui/icons"
import { Pager } from "./pager"
import { pageSize, parameterLimit } from "./types"
import type { Event, Messages, Source } from "./types"

export function SourceDetails({
  source,
  events,
  page,
  focusIndex,
  number,
  onPage,
  onBack,
  onRelated,
  messages: m,
}: {
  source: Source
  events: Event[] | undefined
  page: number
  focusIndex: number | undefined
  number: Intl.NumberFormat
  onPage: (page: number) => void
  onBack: () => void
  onRelated: (key: string) => void
  messages: Messages
}) {
  const back = useRef<HTMLButtonElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    back.current?.focus()
  }, [])
  useEffect(() => {
    if (!scroll.current || !events) return
    const row =
      focusIndex === undefined
        ? null
        : list.current?.children.item(focusIndex - page * pageSize)
    scroll.current.scrollTop = row instanceof HTMLElement ? row.offsetTop : 0
  }, [focusIndex, page, events])

  return (
    <section aria-label={m.source} className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b px-3 py-2">
        <Button
          ref={back}
          variant="ghost"
          size="sm"
          className="-ms-1 mb-1"
          onClick={onBack}
        >
          <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
          {m.back}
        </Button>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <bdi dir="ltr" className="font-mono break-all">
            #{source.id} {source.type}
          </bdi>
          <span>
            {m.events} {number.format(source.count)}
          </span>
        </div>
        {source.target && (
          <bdi
            dir="ltr"
            className="mt-1 line-clamp-3 block font-mono text-sm break-all"
          >
            {source.target}
          </bdi>
        )}
      </div>
      <div
        ref={scroll}
        className="relative min-h-0 flex-1 overflow-auto"
        aria-busy={!events}
      >
        {events ? (
          <ol key={page} ref={list} aria-label={m.events} className="divide-y">
            {events.map((event, index) => (
              <li key={index} className="px-3 py-2.5 text-sm">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <bdi
                    dir="ltr"
                    className="font-mono text-xs text-muted-foreground tabular-nums"
                  >
                    {m.time}{" "}
                    {event.time === null ? "—" : number.format(event.time)}
                  </bdi>
                  <bdi
                    dir="ltr"
                    className="font-mono text-[0.8125rem] font-medium break-all"
                  >
                    {event.type}
                  </bdi>
                  {event.phase && (
                    <span className="text-xs text-muted-foreground">
                      {m[event.phase]}
                    </span>
                  )}
                </div>
                {event.failure && (
                  <bdi
                    dir="ltr"
                    className="mt-1 block font-mono text-xs break-all text-destructive"
                  >
                    {event.failure}
                  </bdi>
                )}
                {event.parameters !== null && (
                  <details className="mt-1">
                    <summary className="w-fit cursor-pointer rounded-sm py-1 text-xs text-muted-foreground focus-visible:outline-ring">
                      {m.parameters}
                    </summary>
                    <pre
                      dir="ltr"
                      className="mt-1 rounded-md bg-muted p-2 font-mono text-xs break-all whitespace-pre-wrap"
                    >
                      {event.parameters}
                    </pre>
                    {event.truncated && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {m.truncated.replace(
                          "{limit}",
                          number.format(parameterLimit)
                        )}
                      </p>
                    )}
                  </details>
                )}
                {event.related && (
                  <Button
                    variant="link"
                    size="sm"
                    className="h-auto px-0 py-1"
                    onClick={() => onRelated(event.related!)}
                  >
                    {m.relatedSource.replace(
                      "{id}",
                      `#${event.related.split(":")[0]}`
                    )}
                  </Button>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p
            role="status"
            className="flex items-center justify-center gap-2 p-5 text-sm"
          >
            <Spinner aria-hidden="true" />
            {m.loading}
          </p>
        )}
      </div>
      <Pager
        page={page}
        total={source.count}
        number={number}
        onPage={onPage}
        messages={m}
      />
    </section>
  )
}
