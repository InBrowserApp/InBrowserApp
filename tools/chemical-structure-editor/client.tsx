import { useId, useReducer, useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent } from "react"

import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { examples } from "./core/examples"
import {
  center,
  changeBondOrder,
  connect,
  constrain,
  distance,
  emptyGraph,
  eraseAt,
  height,
  moveAtom,
  nearestAtom,
  nearestBond,
  placeAtom,
  width,
  type Graph,
  type Point,
} from "./core/graph"
import { initHistory, updateHistory } from "./core/history"
import { toMolfile } from "./core/molfile"
import { Drawing, Endpoint, exportSvg } from "./drawing"
import { Toolbar, type Mode } from "./toolbar"
import type { Messages } from "./types"

type Gesture = {
  id: number
  origin: Point
  start: Point
  end: Point | null
  atom: number
}

const keyboardSteps: Record<string, Point> = {
  ArrowUp: { x: 0, y: -18 },
  ArrowDown: { x: 0, y: 18 },
  ArrowLeft: { x: -18, y: 0 },
  ArrowRight: { x: 18, y: 0 },
}

function pointerPosition(event: PointerEvent<SVGSVGElement>): Point {
  return { x: event.clientX, y: event.clientY }
}

function isDrag(gesture: Gesture, event: PointerEvent<SVGSVGElement>) {
  return distance(gesture.origin, pointerPosition(event)) > 7
}

function pointFrom(event: PointerEvent<SVGSVGElement>) {
  const canvas = event.currentTarget
  const transform = canvas.getScreenCTM()!.inverse()
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
    transform
  )
  return constrain(point)
}

export default function Client({ messages: m }: { messages: Messages }) {
  const [history, dispatch] = useReducer(
    updateHistory,
    examples.benzene,
    initHistory
  )
  const [mode, setMode] = useState<Mode>({ type: "atom", element: "C" })
  const [anchor, setAnchor] = useState<Point | null>(null)
  const [cursor, setCursor] = useState<Point | null>(null)
  const [gesture, setGesture] = useState<Gesture | null>(null)
  const drawing = useRef<SVGGElement>(null)
  const hintId = useId()
  const keyboardHintId = useId()
  const graph = history.current
  const drag = gesture?.end
  const displayGraph =
    mode.type === "move" && gesture && drag && gesture.atom >= 0
      ? moveAtom(graph, gesture.atom, drag)
      : graph

  const snap = (point: Point) => graph.atoms[nearestAtom(graph, point)] ?? point
  const start =
    mode.type === "bond" && gesture && drag ? (anchor ?? gesture.start) : anchor
  const end = mode.type === "bond" ? (drag ?? cursor) : null
  const highlight = start && snap(start)
  const previewEnd = end && snap(end)

  function cancel() {
    setGesture(null)
    setAnchor(null)
  }

  function save(next: Graph) {
    dispatch({ type: "save", graph: next })
    cancel()
  }

  function travel(type: "undo" | "redo") {
    dispatch({ type })
    cancel()
  }

  function activate(point: Point) {
    switch (mode.type) {
      case "atom":
        save(placeAtom(graph, point, mode.element))
        break
      case "erase":
        save(eraseAt(graph, point))
        break
      case "bond": {
        if (anchor) {
          save(connect(graph, anchor, point, mode.order))
          break
        }
        const bond = nearestBond(graph, point, nearestAtom(graph, point))
        if (bond >= 0) save(changeBondOrder(graph, bond, mode.order))
        else setAnchor(snap(point))
        break
      }
      case "move": {
        if (anchor) save(moveAtom(graph, nearestAtom(graph, anchor), point))
        else if (nearestAtom(graph, point) >= 0) setAnchor(snap(point))
        break
      }
    }
  }

  function pointerDown(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0 || gesture) return
    event.currentTarget.focus({ preventScroll: true })
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = pointFrom(event)
    setGesture({
      id: event.pointerId,
      origin: pointerPosition(event),
      start: point,
      end: null,
      atom: nearestAtom(graph, point),
    })
    setCursor(null)
  }

  function pointerMove(event: PointerEvent<SVGSVGElement>) {
    if (gesture?.id === event.pointerId)
      setGesture({
        ...gesture,
        end: isDrag(gesture, event) ? pointFrom(event) : null,
      })
  }

  function pointerUp(event: PointerEvent<SVGSVGElement>) {
    if (gesture?.id !== event.pointerId) return
    const point = pointFrom(event)
    setGesture(null)
    if (!isDrag(gesture, event)) {
      activate(gesture.start)
    } else if (mode.type === "bond") {
      save(connect(graph, anchor ?? gesture.start, point, mode.order))
    } else if (mode.type === "move" && gesture.atom >= 0) {
      save(moveAtom(graph, gesture.atom, point))
    }
  }

  function keyDown(event: KeyboardEvent<SVGSVGElement>) {
    const { key } = event
    if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === "z") {
      event.preventDefault()
      travel(event.shiftKey ? "redo" : "undo")
    } else if (key === "Escape") {
      cancel()
    } else if (Object.hasOwn(keyboardSteps, key)) {
      event.preventDefault()
      const step = keyboardSteps[key]!
      const point = cursor ?? center
      setCursor(constrain({ x: point.x + step.x, y: point.y + step.y }))
    } else if (key === "Enter" || key === " ") {
      event.preventDefault()
      const point = cursor ?? center
      setCursor(point)
      activate(point)
    }
  }

  function download(format: "svg" | "mol") {
    const data =
      format === "svg"
        ? exportSvg(drawing.current!, graph.atoms)
        : toMolfile(graph)
    const mime = format === "svg" ? "image/svg+xml" : "chemical/x-mdl-molfile"
    downloadBlob(
      new Blob([data], { type: mime }),
      `chemical-structure.${format}`
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <Toolbar
        messages={m}
        mode={mode}
        selectMode={(next) => {
          setMode(next)
          cancel()
        }}
        loadExample={save}
        undo={() => travel("undo")}
        redo={() => travel("redo")}
        clear={() => save(emptyGraph)}
        canUndo={history.past.length > 0}
        canRedo={history.future.length > 0}
        isEmpty={graph.atoms.length === 0}
        download={download}
      />
      <p
        id={hintId}
        className="bg-muted/20 px-4 pt-3 pb-2 text-sm text-muted-foreground"
      >
        {
          {
            atom: m.atomHint,
            bond: m.bondHint,
            move: m.moveHint,
            erase: m.eraseHint,
          }[mode.type]
        }
      </p>
      <svg
        aria-label={m.canvas}
        aria-describedby={`${hintId} ${keyboardHintId}`}
        role="application"
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Enter Space Escape"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The canvas supports keyboard drawing.
        tabIndex={0}
        viewBox={`0 0 ${width} ${height}`}
        className="block h-auto w-full touch-none bg-muted/20 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={cancel}
        onLostPointerCapture={({ pointerId }) =>
          setGesture((active) => (active?.id === pointerId ? null : active))
        }
        onKeyDown={keyDown}
        onBlur={() => setCursor(null)}
        style={{
          direction: "ltr",
          cursor:
            mode.type === "move" ? (drag ? "grabbing" : "grab") : "crosshair",
        }}
      >
        <defs>
          <pattern
            id={`${hintId}-grid`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="12"
              cy="12"
              r="1.4"
              className="fill-muted-foreground/25"
            />
          </pattern>
        </defs>
        <rect width={width} height={height} fill={`url(#${hintId}-grid)`} />
        {highlight && previewEnd && (
          <line
            x1={highlight.x}
            y1={highlight.y}
            x2={previewEnd.x}
            y2={previewEnd.y}
            className="stroke-primary/65"
            strokeWidth="3"
            strokeDasharray="7 6"
          />
        )}
        {highlight && <Endpoint point={highlight} />}
        <Drawing graph={displayGraph} drawingRef={drawing} />
        {cursor && (
          <g
            transform={`translate(${cursor.x} ${cursor.y})`}
            className="stroke-primary"
            strokeWidth="2"
          >
            <circle r="12" fill="none" />
            <path d="M-17 0h8 M9 0h8 M0 -17v8 M0 9v8" />
          </g>
        )}
      </svg>
      <span id={keyboardHintId} className="sr-only">
        {m.keyboardHint}
      </span>
    </div>
  )
}
