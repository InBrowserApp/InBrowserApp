import { Molecule } from "openchemlib"

function hasCompleteBranches(smiles: string) {
  let depth = 0
  for (const character of smiles) {
    if (character === "(") depth += 1
    if (character === ")") depth -= 1
    if (depth < 0) return false
  }
  return depth === 0
}

export function drawMolecule(source: string) {
  const smiles = source.trim()
  if (!smiles) return { status: "empty" } as const
  // The library can ignore trailing text and some unfinished bonds or branches.
  if (
    /\s|\(\)|[-=#$:/\\.](?:\)|$)/.test(smiles) ||
    !hasCompleteBranches(smiles)
  ) {
    return { status: "invalid" } as const
  }

  try {
    const molecule = Molecule.fromSmiles(smiles)
    if (molecule.getAllAtoms() === 0) return { status: "invalid" } as const
    return {
      status: "ready",
      svg: molecule.toSVG(640, 420, "molecule", {
        maxAVBL: 96,
        suppressChiralText: true,
      }),
    } as const
  } catch {
    return { status: "invalid" } as const
  }
}
