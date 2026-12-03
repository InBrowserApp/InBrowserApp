import { useEffect, useRef, useState } from "react"
import type { PointerEvent, RefObject } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Maximize2, Minus, Plus } from "@workspace/ui/icons"
import { RelationshipEdge } from "./edge"
import type { EditorMessages } from "./messages"
import {
  COLUMN_HEIGHT,
  HEADER_HEIGHT,
  MAX_POSITION,
  TABLE_WIDTH,
  tableHeight,
} from "./model"
import type { Project, Table } from "./model"
import { TableNode } from "./table-node"

const clampPosition = (position: number) =>
  Math.max(0, Math.min(MAX_POSITION, Math.round(position)))

type Point = { x: number; y: number }
type Drag = { id: string; pointer: number; origin: Point; start: Point }

export function Canvas({
  project,
  selected,
  onSelect,
  reveal,
  onMove,
  svg,
  messages: m,
}: {
  project: Project
  selected: string
  onSelect: (id: string) => void
  reveal?: Table
  onMove: (id: string, point: Point) => void
  svg: RefObject<SVGSVGElement | null>
  messages: EditorMessages
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag>(null)
  const revealed = useRef<Table>(null)
  const fitted = useRef(false)
  const [zoom, setZoom] = useState(1)
  const { tables, relationships } = project
  const width = Math.max(360, ...tables.map(({ x }) => x + TABLE_WIDTH + 48))
  const height = Math.max(
    390,
    ...tables.map((table) => table.y + tableHeight(table) + 36)
  )
  const columns = new Map(
    tables.flatMap((table) =>
      table.columns.map(
        ({ id }, row) =>
          [
            id,
            {
              x: table.x,
              y: table.y + HEADER_HEIGHT + (row + 0.5) * COLUMN_HEIGHT,
            },
          ] as const
      )
    )
  )
  const foreign = new Set(relationships.map(({ from }) => from))

  useEffect(() => {
    const panel = viewport.current
    if (fitted.current || !panel?.clientWidth) return
    fitted.current = true
    setZoom(Math.min(1, panel.clientWidth / width, panel.clientHeight / height))
  }, [width, height])

  useEffect(() => {
    if (!reveal || !viewport.current || revealed.current === reveal) return
    revealed.current = reveal
    const { clientWidth, clientHeight, scrollLeft, scrollTop } =
      viewport.current
    viewport.current.scrollTo({
      left:
        reveal.x * zoom < scrollLeft ||
        (reveal.x + TABLE_WIDTH) * zoom > scrollLeft + clientWidth
          ? Math.max(0, reveal.x * zoom - 24)
          : scrollLeft,
      top:
        reveal.y * zoom < scrollTop ||
        (reveal.y + tableHeight(reveal)) * zoom > scrollTop + clientHeight
          ? Math.max(0, reveal.y * zoom - 24)
          : scrollTop,
    })
  }, [reveal, zoom])

  function startDrag(event: PointerEvent<SVGPathElement>, table: Table) {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    onSelect(table.id)
    drag.current = {
      id: table.id,
      pointer: event.pointerId,
      start: { x: event.clientX, y: event.clientY },
      origin: table,
    }
  }

  function moveDrag(event: PointerEvent<SVGPathElement>) {
    const active = drag.current
    if (active?.pointer !== event.pointerId) return
    onMove(active.id, {
      x: clampPosition(
        active.origin.x + (event.clientX - active.start.x) / zoom
      ),
      y: clampPosition(
        active.origin.y + (event.clientY - active.start.y) / zoom
      ),
    })
  }

  function fit() {
    if (!viewport.current) return
    setZoom(
      Math.min(
        1,
        viewport.current.clientWidth / width,
        viewport.current.clientHeight / height
      )
    )
    viewport.current.scrollTo({ top: 0, left: 0 })
  }

  return (
    <section
      className="min-w-0 overflow-hidden rounded-xl border bg-card"
      aria-label={m.diagram}
    >
      <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
        <h2 className="text-sm font-semibold">{m.diagram}</h2>
        <div className="flex gap-1">
          <Button
            type="button"
            size="icon"
            variant="ghost"
            title={m.zoomOut}
            aria-label={m.zoomOut}
            disabled={zoom <= 0.25}
            onClick={() => setZoom(Math.max(0.25, zoom - 0.15))}
          >
            <Minus />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            title={m.zoomIn}
            aria-label={m.zoomIn}
            disabled={zoom >= 2}
            onClick={() => setZoom(Math.min(2, zoom + 0.15))}
          >
            <Plus />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            title={m.fit}
            aria-label={m.fit}
            onClick={fit}
          >
            <Maximize2 />
          </Button>
        </div>
      </div>
      <div
        ref={viewport}
        dir="ltr"
        className="relative h-[min(390px,68vw)] overflow-auto bg-muted/30 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px] group-data-[focus]/viewport:h-[max(360px,calc(100dvh-13rem))] sm:h-[390px] lg:h-[430px]"
      >
        {tables.length === 0 && (
          <p
            className="pointer-events-none absolute inset-0 grid place-items-center px-4 text-center text-sm text-muted-foreground"
            dir="auto"
          >
            {m.emptyDiagram}
          </p>
        )}
        <svg
          ref={svg}
          xmlns="http://www.w3.org/2000/svg"
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          style={{ width: width * zoom, height: height * zoom }}
          className="block max-w-none"
          fontFamily="ui-monospace, monospace"
          aria-label={m.diagram}
        >
          <title>{m.diagram}</title>
          {relationships.map((link) => {
            const source = columns.get(link.from)
            const target = columns.get(link.to)
            return (
              source &&
              target && (
                <RelationshipEdge
                  key={link.id}
                  source={source}
                  target={target}
                  many={link.cardinality === "manyToOne"}
                />
              )
            )
          })}
          {tables.map((table) => (
            <TableNode
              key={table.id}
              table={table}
              label={table.name || m.table}
              selected={selected === table.id}
              foreignColumns={foreign}
              onSelect={() => onSelect(table.id)}
              onNudge={(deltaX, deltaY) =>
                onMove(table.id, {
                  x: clampPosition(table.x + deltaX),
                  y: clampPosition(table.y + deltaY),
                })
              }
              onPointerDown={(event) => startDrag(event, table)}
              onPointerMove={moveDrag}
              onLostPointerCapture={() => {
                drag.current = null
              }}
            />
          ))}
        </svg>
      </div>
    </section>
  )
}
