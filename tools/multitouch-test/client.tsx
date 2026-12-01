import { useCallback, useEffect, useRef, useState } from "react"
import type { PointerEvent } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Hand, RotateCcw } from "@workspace/ui/icons"

import { createSession, moveTouch, startTouch } from "./core/touches"
import { paintMarkers } from "./touch-markers"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

function relativePosition(event: PointerEvent<HTMLDivElement>) {
  const bounds = event.currentTarget.getBoundingClientRect()
  return {
    x: Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)),
    y: Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)),
  }
}

function releaseTouches(
  area: HTMLDivElement | null,
  session: ReturnType<typeof createSession>
) {
  for (const pointerId of session.touches.keys()) {
    if (area?.hasPointerCapture(pointerId))
      area.releasePointerCapture(pointerId)
  }
  session.touches.clear()
}

export default function MultitouchTest({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const pad = useRef<HTMLDivElement>(null)
  const surface = useRef<HTMLCanvasElement>(null)
  const session = useRef(createSession())
  const frame = useRef(0)
  const [counts, setCounts] = useState({ active: 0, peak: 0 })
  const [reported, setReported] = useState<number | null>(null)
  const number = new Intl.NumberFormat(lang)

  const redraw = useCallback(() => {
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      if (surface.current)
        paintMarkers(surface.current, session.current.touches.values())
    })
  }, [])

  const publish = useCallback(() => {
    setCounts({
      active: session.current.touches.size,
      peak: session.current.peak,
    })
    redraw()
  }, [redraw])

  useEffect(() => {
    setReported(navigator.maxTouchPoints ?? null)
    function clearActive() {
      if (session.current.touches.size === 0) return
      releaseTouches(pad.current, session.current)
      publish()
    }
    function onVisibilityChange() {
      if (document.hidden) clearActive()
    }
    const observer = new ResizeObserver(redraw)
    if (surface.current) observer.observe(surface.current)
    window.addEventListener("blur", clearActive)
    document.addEventListener("visibilitychange", onVisibilityChange)
    return () => {
      observer.disconnect()
      window.removeEventListener("blur", clearActive)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      cancelAnimationFrame(frame.current)
      frame.current = 0
    }
  }, [publish, redraw])

  function end(event: PointerEvent<HTMLDivElement>) {
    if (session.current.touches.delete(event.pointerId)) publish()
  }

  function reset() {
    releaseTouches(pad.current, session.current)
    session.current.peak = 0
    publish()
  }

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border bg-card">
      <div className="flex min-w-0 items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <dl
          aria-live="polite"
          className="grid min-w-0 flex-1 grid-cols-2 gap-x-3 gap-y-1 sm:max-w-100 sm:gap-x-6"
        >
          {(["active", "peak"] as const).map((key) => (
            <div
              key={key}
              className="row-span-2 grid min-w-0 grid-rows-subgrid"
            >
              <dt className="text-sm [overflow-wrap:anywhere] text-muted-foreground">
                {messages[key]}
              </dt>
              <dd className="font-heading text-2xl font-semibold tabular-nums sm:text-3xl">
                {number.format(counts[key])}
              </dd>
            </div>
          ))}
        </dl>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label={messages.reset}
          title={messages.reset}
          className="min-h-11 shrink-0 max-[360px]:size-11 max-[360px]:px-0"
          onClick={reset}
        >
          <RotateCcw data-icon="inline-start" aria-hidden="true" />
          <span className="max-[360px]:sr-only">{messages.reset}</span>
        </Button>
      </div>

      <div
        ref={pad}
        role="region"
        aria-label={messages.area}
        className="relative isolate grid h-[clamp(16rem,45dvh,24rem)] touch-none place-items-center overflow-hidden border-y bg-muted/55 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:18px_18px] select-none"
        onPointerDown={(event) => {
          if (
            event.pointerType !== "touch" ||
            !startTouch(
              session.current,
              event.pointerId,
              relativePosition(event)
            )
          )
            return
          event.currentTarget.setPointerCapture(event.pointerId)
          publish()
        }}
        onPointerMove={(event) => {
          if (
            event.pointerType === "touch" &&
            moveTouch(session.current, event.pointerId, relativePosition(event))
          )
            redraw()
        }}
        onPointerUp={end}
        onPointerCancel={end}
        onLostPointerCapture={end}
      >
        <canvas
          ref={surface}
          width={1}
          height={1}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        />
        {counts.active === 0 && (
          <p className="pointer-events-none grid place-items-center gap-2 px-4 text-center text-sm font-medium text-muted-foreground sm:text-base">
            <Hand aria-hidden="true" className="size-7" />
            {reported === 0 && counts.peak === 0
              ? messages.tryTouchscreen
              : messages.hint}
          </p>
        )}
      </div>

      <dl className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-sm sm:px-6">
        <dt className="text-muted-foreground">{messages.reported}</dt>
        <dd className="font-medium tabular-nums">
          {reported === null ? messages.unavailable : number.format(reported)}
        </dd>
      </dl>
    </section>
  )
}
