import type { Extent, Lattice, Vector } from "./lattice"

export const viewWidth = 480
export const viewHeight = 380
export const minZoom = 75
export const maxZoom = 125

export type View = { yaw: number; pitch: number; zoom: number }
export const initialView: View = { yaw: -0.61, pitch: 0.48, zoom: 100 }

export function turn(view: View, yaw: number, pitch: number): View {
  return {
    ...view,
    yaw: (view.yaw + yaw) % (2 * Math.PI),
    pitch: Math.max(-Math.PI / 2, Math.min(Math.PI / 2, view.pitch + pitch)),
  }
}

function projector(view: View, extent: Extent) {
  const cosYaw = Math.cos(view.yaw)
  const sinYaw = Math.sin(view.yaw)
  const cosPitch = Math.cos(view.pitch)
  const sinPitch = Math.sin(view.pitch)
  const middle = extent / 2
  const scale = (155 * view.zoom) / 100 / extent
  return ([x, y, z]: Vector) => {
    const horizontal = x - middle
    const vertical = y - middle
    const forward = z - middle
    const rotatedX = horizontal * cosYaw - forward * sinYaw
    const rotatedZ = horizontal * sinYaw + forward * cosYaw
    return {
      x: viewWidth / 2 + rotatedX * scale,
      y: viewHeight / 2 - (vertical * cosPitch - rotatedZ * sinPitch) * scale,
      depth: vertical * sinPitch + rotatedZ * cosPitch,
    }
  }
}

export function projectLattice(lattice: Lattice, view: View) {
  const project = projector(view, lattice.extent)
  const atoms = lattice.atoms.map(({ position, site }, index) => ({
    index,
    site,
    ...project(position),
  }))
  return {
    atoms: atoms.slice().sort((a, b) => a.depth - b.depth),
    lines: lattice.lines.map(
      ([start, end]) => [project(start), project(end)] as const
    ),
    neighbors: lattice.neighbors.map(
      ([start, end]) => [atoms[start]!, atoms[end]!] as const
    ),
  }
}
