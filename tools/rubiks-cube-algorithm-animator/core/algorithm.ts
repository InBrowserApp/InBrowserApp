import { Alg, Commutator, Conjugate, Grouping, Move } from "cubing/alg"
import { cube3x3x3 } from "cubing/puzzles"

export const EXAMPLE = ["R", "U", "R'", "U'"]
const MAX_EXPANSION = 1000

export type Result =
  | { type: "ready"; moves: string[] }
  | { type: "invalid" }
  | { type: "unsupported"; move: string }
  | { type: "long" }

function expansionCost(algorithm: Alg): number {
  let cost = 0
  for (const node of algorithm.childAlgNodes()) {
    if (node instanceof Grouping) {
      cost += Math.max(1, Math.abs(node.amount) * expansionCost(node.alg))
    } else if (node instanceof Commutator) {
      cost += 2 * (expansionCost(node.A) + expansionCost(node.B))
    } else if (node instanceof Conjugate) {
      cost += 2 * expansionCost(node.A) + expansionCost(node.B)
    } else {
      cost++
    }
    if (cost > MAX_EXPANSION) return MAX_EXPANSION + 1
  }
  // Empty algorithms still cost a visit when a container expands them.
  return Math.max(1, cost)
}

export async function readAlgorithm(text: string): Promise<Result> {
  const puzzle = await cube3x3x3.kpuzzle()
  const moves: string[] = []
  try {
    const algorithm = new Alg(
      text
        .replace(/[‘’′]/g, "'")
        .replace(/[\t\u00a0\u202f]/g, " ")
        .replace(/\r\n?/g, "\n")
    )
    if (expansionCost(algorithm) > MAX_EXPANSION) return { type: "long" }
    for (const leaf of algorithm.experimentalExpand()) {
      if (!(leaf instanceof Move)) continue
      // WCA notation allows either Rw or 2Rw for the same two-layer turn.
      const move = leaf.toString().replace(/^2(?=[RLUDFB]w)/, "")
      try {
        puzzle.moveToTransformation(move)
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
