export type Vector = readonly [number, number, number]
export type Extent = 1 | 2
export type Site = "corner" | "face" | "inner" | "sodium" | "chloride"
type Seed = { position: Vector; site: Site }
type Segment = readonly [Vector, Vector]

const coordinates = [0, 0.5, 1]
const grid: Vector[] = coordinates.flatMap((x) =>
  coordinates.flatMap((y) => coordinates.map((z) => [x, y, z] as const))
)

function boundaryAxes(position: Vector): number {
  return position.filter((coordinate) => coordinate === 0 || coordinate === 1)
    .length
}

function sitesWithBoundaryAxes(count: number, site: Site): Seed[] {
  return grid
    .filter((point) => boundaryAxes(point) === count)
    .map((position) => ({ position, site }))
}

const corners = sitesWithBoundaryAxes(3, "corner")
const faceCenters = sitesWithBoundaryAxes(1, "face")
const diamondSites: Vector[] = [
  [0.25, 0.25, 0.25],
  [0.25, 0.75, 0.75],
  [0.75, 0.25, 0.75],
  [0.75, 0.75, 0.25],
]

const unitCells = {
  simple: { sites: corners, separationSquared: 1, coordination: 6 },
  body: {
    sites: [...corners, ...sitesWithBoundaryAxes(0, "inner")],
    separationSquared: 0.75,
    coordination: 8,
  },
  face: {
    sites: [...corners, ...faceCenters],
    separationSquared: 0.5,
    coordination: 12,
  },
  diamond: {
    sites: [
      ...corners,
      ...faceCenters,
      ...diamondSites.map((position): Seed => ({ position, site: "inner" })),
    ],
    separationSquared: 3 / 16,
    coordination: 4,
  },
  salt: {
    sites: [
      ...sitesWithBoundaryAxes(3, "chloride"),
      ...sitesWithBoundaryAxes(1, "chloride"),
      ...sitesWithBoundaryAxes(2, "sodium"),
      ...sitesWithBoundaryAxes(0, "sodium"),
    ],
    separationSquared: 0.25,
    coordination: 6,
  },
}

export type Structure = keyof typeof unitCells
export const structures = Object.keys(unitCells) as Structure[]

function gridLines(extent: Extent): Segment[] {
  const lines: Segment[] = []
  for (let a = 0; a <= extent; a++) {
    for (let b = 0; b <= extent; b++) {
      lines.push(
        [
          [0, a, b],
          [extent, a, b],
        ],
        [
          [a, 0, b],
          [a, extent, b],
        ],
        [
          [a, b, 0],
          [a, b, extent],
        ]
      )
    }
  }
  return lines
}

function repeatedSites(sites: readonly Seed[], extent: Extent): Seed[] {
  const positions = new Map<string, Seed>()
  for (let x = 0; x < extent; x++) {
    for (let y = 0; y < extent; y++) {
      for (let z = 0; z < extent; z++) {
        for (const {
          position: [a, b, c],
          site,
        } of sites) {
          const position = [a + x, b + y, c + z] as const
          positions.set(position.join(","), { position, site })
        }
      }
    }
  }
  return [...positions.values()]
}

function nearestNeighbors(
  atoms: readonly Seed[],
  separationSquared: number
): [number, number][] {
  const pairs: [number, number][] = []
  for (let left = 0; left < atoms.length; left++) {
    const [a, b, c] = atoms[left]!.position
    for (let right = left + 1; right < atoms.length; right++) {
      const [x, y, z] = atoms[right]!.position
      if ((x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2 === separationSquared) {
        pairs.push([left, right])
      }
    }
  }
  return pairs
}

export function buildLattice(structure: Structure, extent: Extent) {
  const cell = unitCells[structure]
  const atoms = repeatedSites(cell.sites, extent)
  const counts = new Map<Site, number>()
  for (const { position, site } of cell.sites) {
    const contribution = 0.5 ** boundaryAxes(position)
    counts.set(site, (counts.get(site) ?? 0) + contribution)
  }
  return {
    extent,
    atoms,
    lines: gridLines(extent),
    neighbors: nearestNeighbors(atoms, cell.separationSquared),
    counts,
    coordination: cell.coordination,
  }
}

export type Lattice = ReturnType<typeof buildLattice>
