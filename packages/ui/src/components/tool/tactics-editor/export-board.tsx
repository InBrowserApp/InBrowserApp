import { useLayoutEffect, useRef } from "react"

import { boardSize, type Board } from "@workspace/ui/lib/tactics-board"

import { drawBoard, EXPORT_SCALE, type TacticsSurface } from "./render"

export function paintBoard(
  canvas: HTMLCanvasElement,
  board: Board,
  surface: TacticsSurface
) {
  const { width, height } = boardSize(surface)
  canvas.width = width * EXPORT_SCALE
  canvas.height = height * EXPORT_SCALE
  const context = canvas.getContext("2d")
  if (!context) return false
  drawBoard(context, board, surface)
  return true
}

export function PrintedBoard({
  board,
  surface,
  title,
}: {
  board: Board
  surface: TacticsSurface
  title: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    if (canvas.current) paintBoard(canvas.current, board, surface)
  }, [board, surface])

  return (
    <section className="break-inside-avoid">
      <h1 className="mb-3 text-xl font-semibold">{title}</h1>
      <canvas
        ref={canvas}
        aria-label={title}
        className="block h-auto w-full [print-color-adjust:exact]"
      />
    </section>
  )
}
