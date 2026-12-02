export const defaultPK = {
  strongAcid: 0,
  weakAcid: 4.75,
  weakBase: 4.75,
} as const

export type Mode = keyof typeof defaultPK
export type Setup = {
  mode: Mode
  sampleVolume: number
  sampleConcentration: number
  titrantConcentration: number
  pK: number
}

export type Point = { volume: number; ph: number }

export const equivalenceStep = 120
export const finalStep = 2 * equivalenceStep

export function equivalenceVolume(setup: Setup): number {
  return (
    (setup.sampleVolume * setup.sampleConcentration) /
    setup.titrantConcentration
  )
}

export function phAt(setup: Setup, volume: number): number {
  const totalVolume = setup.sampleVolume + volume
  const sample = (setup.sampleVolume * setup.sampleConcentration) / totalVolume
  const titrant = (volume * setup.titrantConcentration) / totalVolume
  const ka = 10 ** (setup.mode === "weakBase" ? setup.pK - 14 : -setup.pK)

  // The charge residual decreases as pH increases. Bisect on pH so the
  // same solver works before, at, and after equivalence.
  let low = 0
  let high = 14
  for (let iteration = 0; iteration < 48; iteration++) {
    const mid = (low + high) / 2
    const hydrogen = 10 ** -mid
    const waterCharge = hydrogen - 1e-14 / hydrogen
    let charge: number
    switch (setup.mode) {
      case "strongAcid":
        charge = waterCharge + titrant - sample
        break
      case "weakAcid":
        charge = waterCharge + titrant - (sample * ka) / (ka + hydrogen)
        break
      case "weakBase":
        charge = waterCharge + (sample * hydrogen) / (ka + hydrogen) - titrant
        break
    }
    if (charge > 0) low = mid
    else high = mid
  }
  return (low + high) / 2
}

export function buildCurve(setup: Setup): Point[] {
  const equivalence = equivalenceVolume(setup)
  return Array.from({ length: finalStep + 1 }, (_, step) => {
    const volume = (step / equivalenceStep) * equivalence
    return { volume, ph: phAt(setup, volume) }
  })
}

export function curveCsv(points: readonly Point[]): string {
  const rows = points.map(
    ({ volume, ph }) => `${Number(volume.toPrecision(10))},${ph.toFixed(6)}`
  )
  return ["titrant_mL,pH", ...rows].join("\r\n") + "\r\n"
}
