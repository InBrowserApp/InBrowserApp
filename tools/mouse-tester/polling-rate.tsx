import { useEffect, useRef, useState } from "react"
import type { RefObject } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Play } from "@workspace/ui/icons"

import { appendTimestamps, estimatePollingRate } from "./core/polling-rate"
import type englishMessages from "./messages/en.json"

type Reading = NonNullable<ReturnType<typeof estimatePollingRate>>
type Status =
  | { kind: "idle" | "ready" | "measuring" | "insufficient" }
  | { kind: "result"; reading: Reading }
const duration = 3000

function useMousePollingRate(area: RefObject<HTMLDivElement | null>) {
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const stop = useRef<(() => void) | null>(null)
  useEffect(() => () => stop.current?.(), [])

  function reset() {
    stop.current?.()
    setStatus({ kind: "idle" })
  }

  function start() {
    const element = area.current
    if (!element) return
    stop.current?.()
    setStatus({ kind: "ready" })
    const rawUpdates: number[] = []
    const moves: number[] = []
    const controller = new AbortController()
    const { signal } = controller
    let timer: number | undefined

    function finish() {
      const reading = estimatePollingRate(rawUpdates, moves)
      stop.current?.()
      setStatus(
        reading ? { kind: "result", reading } : { kind: "insufficient" }
      )
    }

    function record(event: PointerEvent, timestamps: number[]) {
      if (event.pointerType !== "mouse") return
      appendTimestamps(timestamps, event)
      if (timer === undefined) {
        setStatus({ kind: "measuring" })
        timer = window.setTimeout(finish, duration)
      }
    }

    const raw = (event: Event) => record(event as PointerEvent, rawUpdates)
    const move = (event: PointerEvent) => record(event, moves)
    function visibility() {
      if (document.hidden) reset()
    }

    element.addEventListener("pointerrawupdate", raw, { passive: true, signal })
    element.addEventListener("pointermove", move, { passive: true, signal })
    window.addEventListener("blur", reset, { signal })
    document.addEventListener("visibilitychange", visibility, { signal })
    stop.current = () => {
      window.clearTimeout(timer)
      controller.abort()
      stop.current = null
    }
  }

  return { status, start, reset }
}

function MousePollingRatePanel({
  test,
  messages,
  format,
}: {
  test: ReturnType<typeof useMousePollingRate>
  messages: typeof englishMessages
  format: Intl.NumberFormat
}) {
  const { status, start } = test
  const guidance = {
    idle: null,
    ready: messages.pollingPrompt,
    measuring: messages.pollingMeasuring,
    insufficient: messages.pollingRetry,
  }
  return (
    <section
      aria-label={messages.pollingTitle}
      className="grid min-w-0 items-start gap-2 border-t px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto]"
    >
      <div className="grid min-w-0 gap-1">
        <h3 className="text-sm font-semibold [overflow-wrap:anywhere]">
          {messages.pollingTitle}
        </h3>
        <div className="grid text-sm text-muted-foreground">
          {status.kind === "measuring" && (
            <span aria-hidden="true" className="invisible [grid-area:1/1]">
              {messages.pollingPrompt}
            </span>
          )}
          <div
            role="status"
            className="flex flex-wrap content-start items-baseline gap-x-3 gap-y-1 [grid-area:1/1]"
          >
            {status.kind === "result" ? (
              <>
                <bdi
                  dir="ltr"
                  className="text-lg font-semibold text-foreground tabular-nums"
                >
                  ≈ {format.format(status.reading.hz)} Hz
                </bdi>
                <span>
                  {status.reading.source === "raw"
                    ? messages.pollingRaw
                    : messages.pollingMoves}
                </span>
              </>
            ) : (
              guidance[status.kind]
            )}
          </div>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="min-h-10 max-w-full justify-self-start whitespace-normal"
        disabled={status.kind === "measuring"}
        onClick={start}
      >
        <Play data-icon="inline-start" aria-hidden="true" />
        {messages.pollingStart}
      </Button>
    </section>
  )
}

export { MousePollingRatePanel, useMousePollingRate }
