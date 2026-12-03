import { expect, test } from "vitest"
import { encodeDxf } from "./dxf"
import {
  createCuttingLayout,
  encodeSvg,
  makeBoxPanels,
  validateDimensions,
} from "./geometry"
import type { BoxDimensions, Point } from "./geometry"

const box = { width: 120, depth: 80, height: 50, thickness: 3, kerf: 0 }

function contains(outline: Point[], x: number, y: number) {
  let inside = false
  for (const [[x1, y1], [x2, y2]] of outline.map(
    (point, i) => [point, outline.at(i - 1)!] as const
  )) {
    if (y1 > y !== y2 > y && x < x1 + ((x2 - x1) * (y - y1)) / (y2 - y1))
      inside = !inside
  }
  return inside
}

function midpoints(points: number[]) {
  const sorted = [
    ...new Set(points.map((point) => Number(point.toFixed(8)))),
  ].sort((a, b) => a - b)
  return sorted.slice(1).map((value, i) => (value + sorted[i]!) / 2)
}

test.each<BoxDimensions>([
  box,
  { width: 22.5, depth: 30, height: 17.7, thickness: 3.3, kerf: 0 },
  { width: 30, depth: 40, height: 24, thickness: 6, kerf: 0 },
])(
  "panels fill the shell without gaps or overlaps ($width × $depth × $height)",
  (settings) => {
    const { width, depth, height, thickness: t } = settings
    const [base, front, , side] = makeBoxPanels(settings)
    const floor = base!.outline
    const longWall = front!.outline
    const shortWall = side!.outline
    const xs = midpoints([
      0,
      t,
      width - t,
      width,
      ...[...floor, ...longWall].map(([x]) => x),
    ])
    const ys = midpoints([
      0,
      t,
      depth - t,
      depth,
      ...floor.map(([, y]) => y),
      ...shortWall.map(([x]) => x),
    ])
    const zs = midpoints([
      0,
      t,
      height,
      ...[...longWall, ...shortWall].map(([, y]) => y),
    ])

    for (const x of xs) {
      for (const y of ys) {
        for (const z of zs) {
          const fromSides = x < t || x > width - t
          const fromEnds = y < t || y > depth - t
          const fromBase = z < t
          const owners = [
            fromBase && contains(floor, x, y),
            fromEnds && contains(longWall, x, z),
            fromSides && contains(shortWall, y, z),
          ].filter(Boolean).length
          expect(owners, `Cell at ${x}, ${y}, ${z}`).toBe(
            Number(fromSides || fromEnds || fromBase)
          )
        }
      }
    }
  }
)

test("compensation preserves a gap between parts and moves each outer cut by half the kerf", () => {
  const nominal = createCuttingLayout(box)
  const adjusted = createCuttingLayout({ ...box, kerf: 0.2 })
  for (const [i, panel] of adjusted.panels.entries()) {
    const original = nominal.panels[i]!
    expect(panel.width).toBeCloseTo(original.width + 0.2, 8)
    expect(panel.height).toBeCloseTo(original.height + 0.2, 8)
    const next = adjusted.panels[i + 1]
    if (next && panel.y === next.y)
      expect(next.x - panel.x - panel.width).toBeCloseTo(5)
  }
  const base = adjusted.panels[0]!
  const baseline = base.height + base.y - box.thickness
  const recess = base.outline
    .filter(([, y]) => Math.abs(y - baseline) < 1e-8)
    .slice(0, 2)
  const count = 13
  expect(Math.abs(recess[0]![0] - recess[1]![0])).toBeCloseTo(
    (box.width - 2 * box.thickness) / count - 0.2
  )
})

test("both formats export five closed cutting outlines with millimeter units", () => {
  const layout = createCuttingLayout(box)
  const svg = encodeSvg(layout)
  expect(svg).toContain(`width="${layout.width}mm" height="${layout.height}mm"`)
  expect(svg.match(/<path d="M[^"]+Z"\/>/g)).toHaveLength(5)
  expect(svg).not.toContain("<text")
  const dxf = encodeDxf(layout)
  expect(dxf).toMatch(/\$INSUNITS\r?\n70\r?\n4\r?\n/)
  expect(dxf.match(/\nLWPOLYLINE\r?\n/g)).toHaveLength(5)
  expect(dxf.match(/\n70\r?\n1\r?\n43\r?\n/g)).toHaveLength(5)
})

test("rejects panels with no room for three fingers or a kerf as wide as the stock", () => {
  expect(validateDimensions(box)).toBeUndefined()
  expect(validateDimensions({ ...box, width: 14.99 })).toBe("sizeError")
  expect(validateDimensions({ ...box, height: 11.99 })).toBe("sizeError")
  expect(validateDimensions({ ...box, kerf: 3 })).toBe("kerfError")
  expect(validateDimensions({ ...box, kerf: 2.99999999 })).toBe("kerfError")
  expect(
    validateDimensions({ ...box, width: 15.6, thickness: 3.12, kerf: 0.2 })
  ).toBeUndefined()
})
