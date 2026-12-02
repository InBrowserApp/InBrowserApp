import { useEffect, useId, useRef, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Plus, Scan, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import { createModelViewport } from "@workspace/ui/model-viewport"
import { buildScene } from "./scene"
import type { KeyboardEvent, PointerEvent } from "react"
import type Messages from "./messages/en.json"
import type { ElementInfo, Model } from "./types"

export type Selection = { id: number; info?: ElementInfo | "error" }
type Copy = typeof Messages

const orientations: Record<string, [number, number]> = {
  ArrowLeft: [0.14, 0],
  ArrowRight: [-0.14, 0],
  ArrowUp: [0, -0.14],
  ArrowDown: [0, 0.14],
}

function PropertyRows({
  entries,
}: {
  entries: { name: string; value?: string }[]
}) {
  return (
    <dl className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-3 gap-y-1 text-sm">
      {entries.map(
        ({ name, value }, index) =>
          value && (
            <div className="contents" key={index}>
              <dt className="break-words text-muted-foreground">
                <bdi>{name}</bdi>
              </dt>
              <dd className="break-words">
                <bdi>{value}</bdi>
              </dd>
            </div>
          )
      )}
    </dl>
  )
}

function Properties({
  selection,
  messages: m,
}: {
  selection?: Selection
  messages: Copy
}) {
  if (!selection)
    return <p className="text-sm text-muted-foreground">{m.selectElement}</p>
  if (!selection.info)
    return (
      <p role="status" className="text-sm text-muted-foreground">
        {m.loadingProperties}
      </p>
    )
  if (selection.info === "error")
    return (
      <p role="alert" className="text-sm text-destructive">
        {m.propertyError}
      </p>
    )
  const { type, name, globalId, sets } = selection.info
  return (
    <>
      <PropertyRows
        entries={[
          { name: m.type, value: type },
          { name: m.name, value: name },
          { name: m.globalId, value: globalId },
        ]}
      />
      {sets.map((set, index) => (
        <div className="space-y-2 border-t pt-3" key={index}>
          <h3 className="text-sm font-medium break-words">
            <bdi>{set.name}</bdi>
          </h3>
          <PropertyRows entries={set.values} />
        </div>
      ))}
    </>
  )
}

export default function ModelPanel({
  model,
  messages: m,
  selection,
  onSelect,
}: {
  model: Model
  messages: Copy
  selection?: Selection
  onSelect: (id?: number) => void
}) {
  const host = useRef<HTMLDivElement>(null)
  const properties = useRef<HTMLElement>(null)
  const press = useRef<{ id: number; x: number; y: number } | null>(null)
  const helpId = useId()
  const propertiesId = useId()
  const [state, setState] = useState<
    | {
        scene: ReturnType<typeof buildScene>
        viewport: ReturnType<typeof createModelViewport>
      }
    | "error"
  >()
  const view = state === "error" ? undefined : state
  const selectedId = selection?.id
  useEffect(() => {
    const scene = buildScene(model)
    try {
      const viewport = createModelViewport(host.current!, scene)
      setState({ scene, viewport })
      return () => {
        viewport.dispose()
        scene.dispose()
      }
    } catch {
      scene.dispose()
      setState("error")
      return undefined
    }
  }, [model])
  useEffect(() => {
    view?.scene.select(selectedId)
    view?.viewport.refresh()
  }, [view, selectedId])

  if (state === "error") {
    return (
      <Alert variant="destructive" className="m-3 w-auto">
        <AlertDescription>{m.renderError}</AlertDescription>
      </Alert>
    )
  }

  function selectAt(x: number, y: number) {
    const match = view?.viewport.pickObject(x, y)
    onSelect(match?.userData.elementId as number | undefined)
  }
  function moved(event: PointerEvent<HTMLDivElement>) {
    const from = press.current
    return (
      !from ||
      from.id !== event.pointerId ||
      Math.hypot(event.clientX - from.x, event.clientY - from.y) > 5
    )
  }
  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (!view) return
    const { viewport } = view
    const direction = orientations[event.key]
    if (direction) {
      if (event.shiftKey) viewport.pan(direction[0] * 150, -direction[1] * 150)
      else viewport.rotate(...direction)
    } else if (event.key === "+" || event.key === "=") viewport.zoom(0.8)
    else if (event.key === "-" || event.key === "−") viewport.zoom(1.25)
    else if (event.key === "Enter") {
      const bounds = event.currentTarget.getBoundingClientRect()
      selectAt(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2)
    } else return
    event.preventDefault()
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-auto">
      <div className="flex shrink-0 flex-wrap items-center gap-1 border-b px-2 py-1.5">
        <DocumentIconButton
          label={m.fit}
          disabled={!view}
          onClick={() => view?.viewport.fit()}
        >
          <Scan aria-hidden="true" />
        </DocumentIconButton>
        <DocumentIconButton
          label={m.zoomIn}
          disabled={!view}
          onClick={() => view?.viewport.zoom(0.8)}
        >
          <ZoomIn aria-hidden="true" />
        </DocumentIconButton>
        <DocumentIconButton
          label={m.zoomOut}
          disabled={!view}
          onClick={() => view?.viewport.zoom(1.25)}
        >
          <ZoomOut aria-hidden="true" />
        </DocumentIconButton>
        <span
          className="ms-2 rounded bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
          dir="ltr"
        >
          {model.schema}
        </span>
        {selection && (
          <Button
            size="sm"
            variant="ghost"
            className="ms-auto lg:hidden"
            onClick={() => {
              properties.current?.scrollIntoView({ block: "nearest" })
              properties.current?.focus({ preventScroll: true })
            }}
          >
            {m.showProperties}
          </Button>
        )}
      </div>
      <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,30%)]">
        <div className="flex min-h-0 min-w-0 flex-col">
          <div
            ref={host}
            role="region"
            aria-label={m.viewport}
            aria-describedby={helpId}
            aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight Enter"
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The 3D view has keyboard controls.
            tabIndex={0}
            dir="ltr"
            className="group/view relative h-[clamp(17rem,47dvh,37rem)] min-h-56 flex-auto touch-none overflow-hidden bg-slate-100 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring dark:bg-slate-900"
            onPointerDown={(event) => {
              press.current =
                event.isPrimary && event.button === 0
                  ? { id: event.pointerId, x: event.clientX, y: event.clientY }
                  : null
            }}
            onPointerMove={(event) => {
              if (moved(event)) press.current = null
            }}
            onPointerCancel={() => {
              press.current = null
            }}
            onPointerUp={(event) => {
              if (!moved(event)) selectAt(event.clientX, event.clientY)
              press.current = null
            }}
            onKeyDown={handleKey}
          >
            <Plus
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden -translate-1/2 text-sky-700 drop-shadow-sm group-focus-visible/view:block dark:text-sky-200"
            />
          </div>
          <div className="shrink-0 border-t px-3 py-2 text-xs text-muted-foreground">
            <p className="pointer-coarse:hidden">{m.controls}</p>
            <p className="hidden pointer-coarse:block">{m.touchControls}</p>
            <p id={helpId} className="sr-only">
              {m.keyboardControls}
            </p>
          </div>
        </div>
        <aside
          ref={properties}
          tabIndex={-1}
          aria-labelledby={propertiesId}
          className="min-w-0 space-y-3 overflow-auto border-t bg-muted/15 p-4 lg:max-h-[calc(clamp(17rem,47dvh,37rem)+2rem)] lg:border-s lg:border-t-0 lg:group-data-focus/workspace:max-h-none"
        >
          <h2 id={propertiesId} className="text-sm font-semibold">
            {m.properties}
          </h2>
          <Properties selection={selection} messages={m} />
        </aside>
      </div>
    </div>
  )
}
