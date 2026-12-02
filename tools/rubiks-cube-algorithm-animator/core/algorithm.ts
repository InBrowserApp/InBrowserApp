import { Alg, Move } from "cubing/alg"
import { cube3x3x3 } from "cubing/puzzles"

export const EXAMPLE = ["R", "U", "R'", "U'"]
const MAX_LEAVES = 1000

export type Result =
  | { type: "ready"; moves: string[] }
  | { type: "invalid" }
  | { type: "unsupported"; move: string }
  | { type: "long" }

export async function readAlgorithm(text: string): Promise<Result> {
  const puzzle = await cube3x3x3.kpuzzle()
  const moves: string[] = []
  let leaves = 0
  try {
    const algorithm = new Alg(
      text
        .replace(/[‘’′]/g, "'")
        .replace(/[\t\u00a0\u202f]/g, " ")
        .replace(/\r\n?/g, "\n")
    )
    for (const leaf of algorithm.experimentalExpand()) {
      if (++leaves > MAX_LEAVES) return { type: "long" }
      if (!(leaf instanceof Move)) continue
      const move = leaf.toString()
      try {
        puzzle.moveToTransformation(leaf)
      } catch {
        return { type: "unsupported", move }
      }
      moves.push(move)
    }
  } catch {
    return { type: "invalid" }
  }
  return { type: "ready", moves }
}
