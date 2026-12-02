import GoBoard from "@sabaki/go-board"
import type { Vertex } from "@sabaki/go-board"
import type { Color, GoRecord, RecordNode } from "./record"

export type Position = {
  board: GoBoard
  previousBoard?: GoBoard
  turn: Color
  ply: number
}

const PASS: Vertex = [-1, -1]

export function getPosition(record: GoRecord, cursor: number): Position {
  const line: RecordNode[] = []
  for (let id: number | null = cursor; id !== null;) {
    const node: RecordNode = record.nodes[id]!
    line.push(node)
    id = node.parent
  }

  let board = GoBoard.fromDimensions(record.size)
  let previousBoard: GoBoard | undefined
  let turn: Color = Number(record.nodes[0]!.data.HA?.[0]) > 1 ? -1 : 1
  let ply = 0
  for (const node of line.reverse()) {
    if (node.setup.length) {
      board = board.clone()
      for (const [point, sign] of node.setup) board.set(point, sign)
      previousBoard = undefined
    }
    if (node.move) {
      previousBoard = board
      board = board.makeMove(node.move.color, node.move.point ?? PASS)
      turn = node.move.color === 1 ? -1 : 1
      ply++
    }
    turn = node.nextColor ?? turn
  }
  return { board, previousBoard, turn, ply }
}

export function canPlay(position: Position, point: Vertex) {
  try {
    const next = position.board.makeMove(position.turn, point, {
      preventSuicide: true,
      preventOverwrite: true,
    })
    return (
      !position.previousBoard || next.diff(position.previousBoard)!.length !== 0
    )
  } catch {
    return false
  }
}
