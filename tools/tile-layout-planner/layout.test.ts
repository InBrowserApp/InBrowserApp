import { expect, it } from "vitest"
import { planLayout, tilePaths } from "./layout"
import { changeUnit, EXAMPLE, type Draft } from "./measurements"

const corner: Draft = {
  width: "32",
  height: "21",
  tileWidth: "10",
  tileHeight: "10",
  grout: "1",
  unit: "millimeter",
  pattern: "straight",
  alignment: "corner",
}

function layout(changes: Partial<Draft> = {}) {
  const result = planLayout({ ...corner, ...changes })
  if (typeof result === "string") throw new Error(result)
  return result
}

it("places full tiles on a rectangular surface with the specified grout gap", () => {
  const result = layout()
  expect([result.full, result.cut]).toEqual([6, 0])
  expect(result.pieces.map(({ x, y }) => [x, y])).toEqual([
    [0, 0],
    [11, 0],
    [22, 0],
    [0, 11],
    [11, 11],
    [22, 11],
  ])
  expect(tilePaths(result)).toEqual({
    full: "M0 0h10v10h-10zM11 0h10v10h-10zM22 0h10v10h-10zM0 11h10v10h-10zM11 11h10v10h-10zM22 11h10v10h-10z",
    cut: "",
  })
})

it("groups edge cuts by their placed dimensions without swapping orientation", () => {
  const result = layout({ width: "28", height: "16" })
  expect([result.full, result.cut]).toEqual([2, 4])
  expect(result.cuts).toEqual([
    { width: 10, height: 5, quantity: 2 },
    { width: 6, height: 10, quantity: 1 },
    { width: 6, height: 5, quantity: 1 },
  ])
  expect(tilePaths(result).cut).toContain("M22 11h6v5h-6z")
})

it("chooses wider symmetrical cuts or exact joint centering when full tiles fit", () => {
  const options = { alignment: "center" as const, height: "10" }
  expect(layout({ ...options, width: "25" }).cuts).toEqual([
    { width: 6.5, height: 10, quantity: 2 },
  ])
  expect(layout({ ...options, width: "21", pattern: "half" }).full).toBe(2)
  expect(layout({ ...options, width: "5", height: "5" }).full).toBe(0)
  expect(layout({ ...options, width: "0.5" }).cuts).toEqual([
    { width: 0.5, height: 10, quantity: 1 },
  ])
})

it("covers the perimeter in a centered layout when a wider tile would leave a gap", () => {
  const result = layout({
    width: "3030",
    height: "300",
    tileWidth: "600",
    tileHeight: "300",
    grout: "5",
    alignment: "center",
  })
  expect(result.pieces[0]).toMatchObject({ x: 0, width: 302.5 })
  expect(result.pieces.at(-1)).toMatchObject({ x: 2727.5, width: 302.5 })
})

it("shifts a centered staggered pattern when a narrow strip falls wholly in a joint", () => {
  const result = layout({
    width: "2",
    height: "1000",
    tileWidth: "600",
    tileHeight: "300",
    grout: "5",
    alignment: "center",
    pattern: "half",
  })
  expect(result.pieces).toHaveLength(4)
  for (const piece of result.pieces) {
    expect(piece).toMatchObject({ x: 0, width: 2, cut: true })
  }
})

it("uses the repeating tile pitch, including grout, for half and third offsets", () => {
  expect(
    layout({ pattern: "half" }).pieces.filter(({ y }) => y === 11)[0]
  ).toMatchObject({
    x: 0,
    width: 4.5,
  })
  const stagger = layout({ height: "43", pattern: "third" })
  expect(stagger.pieces.filter(({ y }) => y === 11)[0]?.width).toBeCloseTo(
    6.333333
  )
  expect(stagger.pieces.filter(({ y }) => y === 22)[0]?.width).toBeCloseTo(
    2.666667
  )
  expect(stagger.pieces.filter(({ y }) => y === 33)[0]?.width).toBe(10)
})

it("preserves geometry while switching units and leaves unfinished fields editable", () => {
  const inches = changeUnit(EXAMPLE, "inch")
  expect(planLayout(inches)).toEqual(planLayout(EXAMPLE))
  expect(changeUnit(inches, "millimeter")).toEqual({
    ...EXAMPLE,
    unit: "millimeter",
    width: "4200",
    height: "3200",
    tileWidth: "600",
    tileHeight: "300",
    grout: "3",
  })
  expect(changeUnit({ ...EXAMPLE, height: "" }, "inch").height).toBe("")
})

it("reports incomplete measurements and bounds the number of pieces", () => {
  for (const values of [
    { width: "" },
    { height: "0" },
    { grout: "10" },
    { grout: "-1" },
    { tileHeight: "Infinity" },
  ]) {
    expect(planLayout({ ...corner, ...values })).toBe("invalid")
  }
  expect(
    planLayout({ ...corner, width: "6010", grout: "0", tileWidth: "1" })
  ).toBe("tooMany")
  expect(
    planLayout({ ...corner, height: "6010", grout: "0", tileHeight: "1" })
  ).toBe("tooMany")
  expect(
    planLayout({
      ...corner,
      width: "80",
      height: "76",
      grout: "0",
      tileWidth: "1",
      tileHeight: "1",
    })
  ).toBe("tooMany")
  expect(
    layout({
      width: "80",
      height: "75",
      grout: "0",
      tileWidth: "1",
      tileHeight: "1",
    }).full
  ).toBe(6000)
})
