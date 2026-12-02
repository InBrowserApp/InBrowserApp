import { Lightbulb, Trash2 } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { useEffect, useId, useRef, useState } from "react"

import type { Messages } from "../client"
import type {
  Circuit,
  Component,
  InputPin,
  Reading,
  Signal,
} from "../core/circuit"
import { cardHeight, layoutCircuit, pinY } from "../core/layout"
import { GateSymbol } from "./gate-symbol"
import { interpolate, signalText, signalTone } from "./signals"

type BoardProps = {
  circuit: Circuit
  readings: Map<number, Reading>
  source: number | null
  connectedPin: InputPin | null
  messages: Messages
  onSource: (id: number) => void
  onPin: (pin: InputPin) => void
  onToggle: (id: number) => void
  onRemove: (id: number) => void
}

type PartCardProps = Omit<BoardProps, "circuit" | "readings"> & {
  part: Component
  parts: Map<number, Component>
  position: { x: number; y: number }
  signal: Signal
  width: number
}

const portClass =
  "absolute z-10 flex size-10 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

function PartCard({
  part,
  parts,
  position,
  signal,
  width,
  source,
  connectedPin,
  messages,
  onSource,
  onPin,
  onToggle,
  onRemove,
}: PartCardProps) {
  const { id, label, pins } = part
  const active = source === id
  const output = part.part === "output"
  const removeLabel = interpolate(messages.remove, { node: label })
  const sourceLabel = interpolate(messages.outputPin, { node: label })
  return (
    <div
      className={cn(
        "absolute rounded-xl border bg-card shadow-sm",
        active && "border-primary ring-2 ring-primary/30"
      )}
      style={{
        left: position.x,
        top: position.y,
        width,
        height: cardHeight,
      }}
    >
      <button
        type="button"
        className="absolute end-0.5 top-0.5 z-10 grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        aria-label={removeLabel}
        title={removeLabel}
        onClick={() => onRemove(id)}
      >
        <Trash2 aria-hidden="true" className="size-3.5" />
      </button>

      {pins.map((from, index) => {
        const pin = interpolate(messages.inputPin, {
          node: label,
          pin: index + 1,
        })
        const name =
          from === null
            ? pin
            : interpolate(messages.connectedPin, {
                pin,
                source: parts.get(from)!.label,
              })
        const selected = connectedPin?.id === id && connectedPin.index === index
        return (
          <button
            type="button"
            key={index}
            className={cn(
              portClass,
              "left-0 -translate-x-1/2 -translate-y-1/2",
              width < 100 && "w-6",
              (source !== null || selected) && "text-primary"
            )}
            style={{ top: pinY(pins.length, index) }}
            aria-label={name}
            aria-pressed={selected}
            title={name}
            onClick={() => onPin({ id, index })}
          >
            <span
              className={cn(
                "size-3 rounded-full border-2 border-current bg-card",
                from !== null && "bg-current",
                source !== null && "ring-2 ring-primary/30"
              )}
            />
          </button>
        )
      })}

      <div className="flex h-full flex-col items-center justify-center gap-1 px-5">
        <span
          className="font-mono text-xs font-semibold"
          title={messages.parts[part.part]}
        >
          {label}
        </span>
        {part.part === "input" ? (
          <button
            type="button"
            role="switch"
            aria-checked={part.bit === 1}
            aria-label={interpolate(messages.toggle, { node: label })}
            onClick={() => onToggle(id)}
            className={cn(
              "grid min-h-10 min-w-14 place-items-center rounded-md border px-2 font-mono text-base font-semibold hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              part.bit === 1
                ? "border-emerald-600/50 bg-emerald-500/10"
                : "bg-muted/60",
              signalTone(signal)
            )}
          >
            {part.bit}
          </button>
        ) : (
          <div className={cn("flex items-center gap-2", signalTone(signal))}>
            {part.part === "output" ? (
              <Lightbulb aria-hidden="true" className="size-6" />
            ) : (
              <GateSymbol part={part.part} />
            )}
            <span
              className="min-w-4 font-mono text-lg font-semibold"
              title={signal === null ? messages.unknown : undefined}
            >
              {signalText(signal)}
            </span>
          </div>
        )}
      </div>

      {!output && (
        <button
          type="button"
          className={cn(
            portClass,
            "right-0 translate-x-1/2 -translate-y-1/2 hover:text-primary",
            width < 100 && "w-6",
            active ? "text-primary" : signalTone(signal)
          )}
          style={{ top: cardHeight / 2 }}
          aria-label={sourceLabel}
          aria-pressed={active}
          title={sourceLabel}
          onClick={() => onSource(id)}
        >
          <span
            className={cn(
              "size-3 rounded-full border-2 border-current bg-card",
              active && "bg-current ring-2 ring-primary/30"
            )}
          />
        </button>
      )}
    </div>
  )
}

function CircuitBoard({ circuit, readings, ...props }: BoardProps) {
  const { messages } = props
  const hintId = useId()
  const container = useRef<HTMLDivElement>(null)
  const [availableWidth, setAvailableWidth] = useState<number | null>(null)
  const { width, height, partWidth, positions, wires } = layoutCircuit(
    circuit,
    readings,
    availableWidth !== null && availableWidth < 570
  )
  const parts = new Map(circuit.map((part) => [part.id, part]))
  const canScroll = availableWidth === null || width > availableWidth

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setAvailableWidth(entry!.contentRect.width)
    })
    observer.observe(container.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-w-0" ref={container}>
      {circuit.length ? (
        <>
          <section
            className="overflow-x-auto bg-muted/25 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
            dir="ltr"
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling across the schematic.
            tabIndex={0}
            aria-label={messages.board}
            aria-describedby={canScroll ? hintId : undefined}
            style={{
              backgroundImage:
                "radial-gradient(circle, var(--border) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          >
            <div className="mx-auto grid w-max min-w-full place-items-center py-3">
              <div className="relative" style={{ width, height }}>
                <svg
                  className="pointer-events-none absolute inset-0"
                  width={width}
                  height={height}
                  aria-hidden="true"
                  fill="none"
                >
                  {wires.map(({ key, path, signal }) => (
                    <path
                      key={key}
                      d={path}
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeDasharray={signal === null ? "4 4" : undefined}
                      className={signalTone(signal)}
                    />
                  ))}
                </svg>
                {circuit.map((part) => (
                  <PartCard
                    key={part.id}
                    {...props}
                    part={part}
                    parts={parts}
                    position={positions.get(part.id)!}
                    signal={readings.get(part.id)!.signal}
                    width={partWidth}
                  />
                ))}
              </div>
            </div>
          </section>
          {canScroll && (
            <p
              id={hintId}
              className="border-t px-4 py-2 text-xs text-muted-foreground"
            >
              {messages.scroll}
            </p>
          )}
        </>
      ) : (
        <div className="grid min-h-64 place-items-center bg-muted/25 p-6 text-center text-sm text-muted-foreground">
          {messages.empty}
        </div>
      )}
    </div>
  )
}

export { CircuitBoard }
