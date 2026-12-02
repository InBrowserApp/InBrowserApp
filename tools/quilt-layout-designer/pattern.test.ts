import { expect, it } from "vitest"
import {
  blankPattern,
  decodeBlock,
  editCells,
  encodeBlock,
  examplePattern,
  fabricCounts,
  finishedSize,
  parsePattern,
  resizePattern,
} from "./pattern"
import { ink, patches } from "./patches"

it("round trips solid squares and four triangle orientations", () => {
  const square = { shape: "square", first: 3 } as const
  expect(decodeBlock(encodeBlock(square))).toEqual(square)
  for (let rotation = 0; rotation < 4; rotation++) {
    const block = { shape: "hst", first: 2, second: 5, rotation } as const
    expect(decodeBlock(encodeBlock(block))).toEqual(block)
  }
  expect(decodeBlock(0)).toBeNull()
  expect(parsePattern(JSON.stringify(examplePattern()))).toEqual(
    examplePattern()
  )
})

it("counts triangle pieces and solid squares separately", () => {
  const square = encodeBlock({ shape: "square", first: 1 })
  const half = encodeBlock({ shape: "hst", first: 1, second: 1, rotation: 3 })
  const secondHalf = encodeBlock({
    shape: "hst",
    first: 1,
    second: 2,
    rotation: 0,
  })
  const pattern = {
    ...blankPattern(2, 2),
    cells: [square, half, secondHalf, 0],
  }
  expect(
    fabricCounts(pattern).map(({ index, squares, triangles }) => [
      index,
      squares,
      triangles,
    ])
  ).toEqual([
    [1, 1, 3],
    [2, 0, 1],
  ])
  expect(fabricCounts(blankPattern())).toEqual([])
  expect(
    fabricCounts(examplePattern()).reduce((total, c) => total + c.triangles, 0)
  ).toBe(96)
})

it("resizes a layout without losing its top-left blocks and applies finished size", () => {
  const original = blankPattern(2, 3)
  const painted = editCells(original, { x: 1, y: 2 }, { x: 1, y: 2 }, 2, false)
  const bigger = resizePattern(painted, 4, 5, 8, "centimeter")
  expect(bigger.cells[9]).toBe(2)
  expect(finishedSize(bigger, "en")).toBe("32 × 40 cm")
  expect(finishedSize(examplePattern(), "en")).toBe("36 × 48 in")
  expect(resizePattern(bigger, 4, 5, 8, "centimeter")).toBe(bigger)
  expect(resizePattern(bigger, 4, 5, 9, "centimeter").cells).toBe(bigger.cells)
  expect(editCells(painted, { x: 1, y: 2 }, { x: 1, y: 2 }, 2, false)).toBe(
    painted
  )
  expect(
    editCells(original, { x: 1, y: 1 }, { x: 1, y: 1 }, 3, true).cells
  ).toEqual(Array(6).fill(3))
})

it("rotates both fabrics around the same geometric diagonal and chooses contrasting labels", () => {
  const initial = patches({ shape: "hst", first: 0, second: 1, rotation: 0 })
  const rotated = patches({ shape: "hst", first: 0, second: 1, rotation: 1 })
  expect(initial[0]?.points).toBe("0,0 1,0 0,1")
  expect(rotated[0]?.points).toBe("1,0 1,1 0,0")
  expect(rotated[1]?.points).toBe("0,1 0,0 1,1")
  expect(patches({ shape: "square", first: 0 })[0]).toMatchObject({
    x: 0.5,
    y: 0.5,
  })
  expect(ink("#ffffff")).toBe("#171717")
  expect(ink("#145a61")).toBe("#ffffff")
})

it.each([
  null,
  {},
  { ...blankPattern(), version: 2 },
  { ...blankPattern(), width: 0 },
  { ...blankPattern(), height: 33 },
  { ...blankPattern(), size: "6" },
  { ...blankPattern(), size: 200.1 },
  { ...blankPattern(), unit: "yard" },
  { ...blankPattern(), palette: [] },
  { ...blankPattern(), palette: ["blue", "red"] },
  { ...blankPattern(), cells: null },
  { ...blankPattern(), cells: [1] },
  { ...blankPattern(1, 1), cells: [-1] },
  { ...blankPattern(1, 1), cells: [7] },
  {
    ...blankPattern(1, 1),
    cells: [encodeBlock({ shape: "hst", first: 0, second: 12, rotation: 0 })],
  },
  {
    ...blankPattern(1, 1),
    cells: [encodeBlock({ shape: "hst", first: 0, second: 1, rotation: 4 })],
  },
])("rejects an invalid quilt layout project %#", (json) => {
  expect(() => parsePattern(JSON.stringify(json))).toThrow(
    "Invalid quilt layout"
  )
})
