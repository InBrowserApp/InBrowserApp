import { useEffect, useRef, useState } from "react"
import type { KeyboardEvent } from "react"
import { cn } from "@workspace/ui/lib/utils"
import { FILES, HEIGHT, PIECE_FONT, WIDTH, drawBoard } from "./draw-board"
import type { Position } from "./core/position"
import type { Messages } from "./messages"

const ORDER = Array.from({ length: 90 }, (_, index) => index)
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

export function Board({
  position,
  flipped,
  selected,
  messages,
  onSelect,
}: {
  position: Position
  flipped: boolean
  selected: number | null
  messages: Messages
  onSelect: (square: number) => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [focus, setFocus] = useState(85)

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d")
    if (!ctx) return
    drawBoard(ctx, position, flipped)
    let current = true
    void document.fonts.load(PIECE_FONT, "車楚").then(
      () => {
        if (current) drawBoard(ctx, position, flipped)
      },
      () => {
        /* The initial drawing uses the browser's fallback font. */
      }
    )
    return () => {
      current = false
    }
  }, [position, flipped])

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const direction = ARROWS[event.key]
    if (!direction) return
    event.preventDefault()
    const column = (index % 9) + direction[0]
    const row = Math.floor(index / 9) + direction[1]
    if (column < 0 || column >= 9 || row < 0 || row >= 10) return
    event.currentTarget.parentElement
      ?.querySelector<HTMLButtonElement>(`[data-visual="${row * 9 + column}"]`)
      ?.focus()
  }

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-amber-950/20 bg-[#f5e5c9] shadow-sm"
      dir="ltr"
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
    >
      <canvas
        ref={canvas}
        width={WIDTH}
        height={HEIGHT}
        aria-hidden="true"
        className="absolute inset-0 size-full"
      />
      <div
        role="group"
        aria-label={messages.board}
        className="absolute grid grid-cols-9 grid-rows-10"
        style={{
          left: `${(10 / WIDTH) * 100}%`,
          top: `${(10 / HEIGHT) * 100}%`,
          width: `${(900 / WIDTH) * 100}%`,
          height: `${(1000 / HEIGHT) * 100}%`,
        }}
      >
        {ORDER.map((visual) => {
          const index = flipped ? 89 - visual : visual
          const square = `${FILES.charAt(index % 9)}${9 - Math.floor(index / 9)}`
          const piece = position.squares[index]
          return (
            <button
              key={index}
              type="button"
              data-point={square}
              data-visual={visual}
              aria-label={
                piece ? `${square} · ${messages.pieces[piece]}` : square
              }
              aria-pressed={selected === index}
              tabIndex={focus === index ? 0 : -1}
              onFocus={() => setFocus(index)}
              onKeyDown={(event) => navigate(event, visual)}
              onClick={() => onSelect(index)}
              className={cn(
                "cursor-pointer rounded-full outline-offset-[-3px] hover:bg-[#8b5934]/10 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-[#205763]",
                selected === index && "ring-3 ring-[#205763] ring-inset"
              )}
            />
          )
        })}
      </div>
    </div>
  )
}
