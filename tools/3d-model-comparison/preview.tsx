import { useEffect, useRef, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Scan, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import { createComparisonViewport } from "./viewport"

import type { KeyboardEvent } from "react"
import type Messages from "./messages/en.json"
import type { ComparisonPair } from "./viewport"

const rotation: Record<string, [number, number]> = {
  ArrowLeft: [0.14, 0],
  ArrowRight: [-0.14, 0],
  ArrowUp: [0, -0.14],
  ArrowDown: [0, 0.14],
}

export default function Preview({
  sides,
  messages: m,
}: {
  sides: ComparisonPair
  messages: typeof Messages
}) {
  const host = useRef<HTMLDivElement>(null)
  const [view, setView] =
    useState<ReturnType<typeof createComparisonViewport>>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!host.current) return
    try {
      const viewport = createComparisonViewport(host.current)
      setView(viewport)
      return () => viewport.dispose()
    } catch {
      setFailed(true)
      return undefined
    }
  }, [])
  useEffect(() => view?.setModels(sides), [view, sides])

  function handleKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (!view) return
    const direction = rotation[event.key]
    if (direction) {
      if (event.shiftKey) view.pan(direction[0] * 150, -direction[1] * 150)
      else view.rotate(...direction)
    } else if (event.key === "+" || event.key === "=") view.zoom(0.8)
    else if (event.key === "-" || event.key === "−") view.zoom(1.25)
    else return
    event.preventDefault()
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      {failed ? (
        <p role="status" className="p-4 text-sm text-muted-foreground">
          {m.renderError}
        </p>
      ) : (
        <>
          <div className="flex flex-wrap gap-2 border-b px-3 py-2">
            <Button
              className="min-h-11 sm:min-h-0"
              type="button"
              variant="outline"
              disabled={!view}
              onClick={() => view?.fit()}
            >
              <Scan aria-hidden="true" /> {m.fit}
            </Button>
            <DocumentIconButton
              className="min-h-11 min-w-11 sm:min-h-0 sm:min-w-0"
              type="button"
              variant="outline"
              label={m.zoomIn}
              disabled={!view}
              onClick={() => view?.zoom(0.8)}
            >
              <ZoomIn aria-hidden="true" />
            </DocumentIconButton>
            <DocumentIconButton
              className="min-h-11 min-w-11 sm:min-h-0 sm:min-w-0"
              type="button"
              variant="outline"
              label={m.zoomOut}
              disabled={!view}
              onClick={() => view?.zoom(1.25)}
            >
              <ZoomOut aria-hidden="true" />
            </DocumentIconButton>
          </div>
          <div className="grid grid-cols-2 divide-x divide-border border-b text-center text-sm font-medium">
            <div className="min-w-0 px-2 py-2 wrap-anywhere">{m.original}</div>
            <div className="min-w-0 px-2 py-2 wrap-anywhere">{m.revised}</div>
          </div>
          <div
            ref={host}
            role="region"
            aria-label={m.preview}
            aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight Shift+ArrowUp Shift+ArrowDown Shift+ArrowLeft Shift+ArrowRight"
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The comparison viewport supports keyboard camera controls.
            tabIndex={0}
            onKeyDown={handleKeyboard}
            className="relative h-64 cursor-grab touch-none bg-muted/35 outline-none group-data-[focus]/viewport:h-[max(300px,calc(100dvh-12rem))] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset active:cursor-grabbing sm:h-[26rem]"
          >
            <div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 divide-x divide-border text-center text-sm text-muted-foreground">
              {sides.map(({ model }, index) => (
                <div key={index} className="grid place-items-center px-2">
                  {!model && m.emptySide}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
