import { useState } from "react"
import type { KeyboardEvent } from "react"
import type { SignMap, Vertex } from "@sabaki/go-board"
import { cn } from "@workspace/ui/lib/utils"
import type { Messages } from "./messages"

const FILES = "ABCDEFGHJKLMNOPQRSTUVWXYZ"

export function coordinate([x, y]: Vertex, size: number) {
  return `${FILES.charAt(x)}${size - y}`
}

function starPoint(x: number, y: number, size: number) {
  if (![9, 13, 19].includes(size)) return false
  const middle = (size - 1) / 2
  const first = size === 9 ? 2 : 3
  const edge = [first, size - 1 - first]
  if (size === 19) edge.push(middle)
  return (
    (x === middle && y === middle) || (edge.includes(x) && edge.includes(y))
  )
}

export function Board({
  stones,
  selected,
  messages,
  onPlay,
}: {
  stones: SignMap
  selected?: Vertex | null
  messages: Messages
  onPlay: (point: Vertex) => void
}) {
  const size = stones.length
  const center = Math.floor(size / 2)
  const [focused, setFocused] = useState(`${center}-${center}`)
  const grid = {
    gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
  }
  const spacing = `${100 / (size - 1)}%`

  function navigate(
    event: KeyboardEvent<HTMLButtonElement>,
    x: number,
    y: number
  ) {
    const direction = new Map<string, Vertex>([
      ["ArrowLeft", [-1, 0]],
      ["ArrowRight", [1, 0]],
      ["ArrowUp", [0, -1]],
      ["ArrowDown", [0, 1]],
    ]).get(event.key)
    if (!direction) return
    event.preventDefault()
    const target = `${x + direction[0]}-${y + direction[1]}`
    event.currentTarget.parentElement
      ?.querySelector<HTMLButtonElement>(`[data-point="${target}"]`)
      ?.focus()
  }

  return (
    <div
      dir="ltr"
      className="relative aspect-square rounded-xl border border-[#956d3b]/35 bg-[#e9c58f] p-[5.5%] text-[#483021] shadow-sm"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-[5.5%] top-[1.55%] grid items-center text-center font-mono text-[clamp(8px,1.8vw,11px)] leading-none font-semibold"
        style={{ gridTemplateColumns: grid.gridTemplateColumns }}
      >
        {Array.from(FILES.slice(0, size), (file) => (
          <span key={file}>{file}</span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-y-[5.5%] left-[1.25%] grid items-center font-mono text-[clamp(8px,1.8vw,11px)] leading-none font-semibold"
        style={{ gridTemplateRows: grid.gridTemplateRows }}
      >
        {stones.map((_, index) => (
          <span key={index}>{size - index}</span>
        ))}
      </div>
      <div
        role="group"
        aria-label={messages.board}
        className="relative grid h-full"
        style={grid}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute border-r border-b border-[#89673e]"
          style={{
            inset: `${50 / size}%`,
            backgroundImage:
              "linear-gradient(to right, #89673e 1px, transparent 1px), linear-gradient(to bottom, #89673e 1px, transparent 1px)",
            backgroundSize: `${spacing} ${spacing}`,
          }}
        />
        {stones.flatMap((row, y) =>
          row.map((stone, x) => {
            const point: Vertex = [x, y]
            const key = `${x}-${y}`
            const last = selected?.[0] === x && selected[1] === y
            const label = coordinate(point, size)
            return (
              <button
                key={key}
                type="button"
                data-point={key}
                aria-label={
                  stone
                    ? `${label} · ${stone === 1 ? messages.black : messages.white}`
                    : label
                }
                tabIndex={focused === key ? 0 : -1}
                onFocus={() => setFocused(key)}
                onKeyDown={(event) => navigate(event, x, y)}
                onClick={() => onPlay(point)}
                className="group relative grid cursor-pointer place-items-center rounded-full focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#67461a]"
              >
                {stone ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-[92%] place-items-center rounded-full border border-black/25 shadow-[0_1px_2px_#3b220775]",
                      stone === 1
                        ? "bg-[radial-gradient(circle_at_35%_28%,#58616e,#161c25_75%)]"
                        : "bg-[radial-gradient(circle_at_35%_28%,#fffdf6,#e6ddc7_80%)]"
                    )}
                  >
                    {last && (
                      <span
                        className={cn(
                          "size-1/3 rounded-full border",
                          stone === 1 ? "border-white" : "border-[#513721]"
                        )}
                      />
                    )}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "rounded-full bg-[#684826]",
                      starPoint(x, y, size)
                        ? "size-[24%] max-h-1.5 max-w-1.5"
                        : "size-2/3 opacity-0 group-hover:opacity-30"
                    )}
                  />
                )}
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
