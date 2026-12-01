import { describe, expect, it } from "vitest"
import {
  curveParameter,
  isCurve,
  lineBounds,
  pointOnCurve,
  removeShape,
  resolve,
  type Kind,
  type Shape,
} from "./model"

const point = (id: number, x: number, y: number): Shape => ({
  id,
  kind: "point",
  refs: [],
  position: { x, y },
})
const shape = (
  id: number,
  kind: Kind,
  refs: number[],
  parameter?: number
): Shape => ({
  id,
  kind,
  refs,
  parameter,
})
const xy = (x: number, y: number) => ({ x, y })
const location = (x: number, y: number) => ({
  type: "point",
  position: xy(x, y),
})

describe("dynamic geometry", () => {
  it("recalculates dependent constructions and measurements after moving a point", () => {
    const figures = [
      point(1, 0, 0),
      point(2, 4, 0),
      point(3, 4, 4),
      shape(4, "segment", [1, 2]),
      shape(5, "midpoint", [1, 2]),
      shape(6, "perpendicular", [3, 4]),
      shape(7, "intersection", [4, 6]),
      shape(8, "distance", [1, 2]),
      shape(9, "angle", [1, 2, 3]),
      shape(10, "polygon", [1, 2, 3]),
      shape(11, "parallel", [3, 4]),
      shape(12, "bisector", [1, 2]),
      shape(13, "angleBisector", [1, 2, 3]),
      shape(14, "reflect", [3, 4]),
      shape(15, "circumcircle", [1, 2, 3]),
    ]
    const first = resolve(figures)
    expect(first.get(5)).toEqual(location(2, 0))
    expect(first.get(7)).toEqual(location(4, 0))
    expect(first.get(8)).toMatchObject({ value: 4 })
    expect(first.get(9)).toMatchObject({ value: 90 })
    expect(first.get(10)).toMatchObject({
      vertices: [xy(0, 0), xy(4, 0), xy(4, 4)],
    })
    expect(first.get(11)).toMatchObject({ vector: xy(4, 0) })
    expect(first.get(12)).toMatchObject({ start: xy(2, 0) })
    expect(first.get(13)).toMatchObject({ vector: xy(-1, 1) })
    expect(first.get(14)).toEqual(location(4, -4))
    expect(first.get(15)).toMatchObject({
      center: xy(2, 2),
      radius: Math.sqrt(8),
    })
    figures[1] = point(2, 8, 0)
    const after = resolve(figures)
    expect(after.get(5)).toEqual(location(4, 0))
    expect(after.get(8)).toMatchObject({ value: 8 })
    expect(after.get(9)).toMatchObject({ value: 45 })
    expect(removeShape(figures, 2).map(({ id }) => id)).toEqual([1, 3])
  })

  it("preserves the intersection branch as a ray is dragged across a circle", () => {
    const figures = [
      point(1, 0, 0),
      point(2, 1, 0),
      point(3, -2, 0),
      shape(4, "circle", [1, 2]),
      shape(5, "ray", [3, 2]),
      shape(6, "intersection", [5, 4]),
      shape(7, "intersection", [5, 4], 1),
      shape(8, "onCurve", [4], Math.PI / 2),
    ]
    const first = resolve(figures)
    expect(first.get(6)).toEqual(location(-1, 0))
    expect(first.get(7)).toEqual(location(1, 0))
    expect(first.get(8)).toMatchObject({ position: { y: 1 } })
    figures[2] = point(3, 0, 0)
    const after = resolve(figures)
    expect(after.has(6)).toBe(false)
    expect(after.get(7)).toEqual(location(1, 0))
  })

  it("clips visible lines and projects points onto finite curves", () => {
    const result = resolve([
      point(1, 0, 0),
      point(2, 2, 0),
      shape(3, "segment", [1, 2]),
      shape(4, "circle", [1, 2]),
    ])
    const segment = result.get(3)!
    const circle = result.get(4)!
    expect(isCurve(segment)).toBe(true)
    if (segment.type !== "line" || circle.type !== "circle") throw Error()
    expect(curveParameter(segment, xy(3, 1))).toBe(1)
    expect(curveParameter(segment, xy(-1, 1))).toBe(0)
    expect(pointOnCurve(segment, 0.5)).toEqual(xy(1, 0))
    expect(curveParameter(circle, xy(0, 4))).toBe(Math.PI / 2)
    const viewport = { left: -1, right: 1, top: -1, bottom: 1 }
    expect(lineBounds(segment, viewport)).toEqual([xy(0, 0), xy(1, 0)])
    expect(
      lineBounds({ ...segment, start: xy(0, 2) }, viewport)
    ).toBeUndefined()
    const diagonal = lineBounds(
      { ...segment, vector: xy(8e-9, 8e-9), range: [-Infinity, Infinity] },
      viewport
    )
    expect(diagonal?.[0].x).toBeCloseTo(-1)
    expect(diagonal?.[1].y).toBeCloseTo(1)
  })
})

describe("intersection domains and degeneracy", () => {
  it("evaluates both circle solutions, tangent contact and disjoint or coincident circles", () => {
    function pair(x: number) {
      return resolve([
        point(1, 0, 0),
        point(2, 2, 0),
        point(3, x, 0),
        point(4, x + 2, 0),
        shape(5, "circle", [1, 2]),
        shape(6, "circle", [3, 4]),
        shape(7, "intersection", [5, 6]),
        shape(8, "intersection", [5, 6], 1),
      ])
    }
    expect(pair(2).get(7)).toEqual(location(1, Math.sqrt(3)))
    expect(pair(2).get(8)).toEqual(location(1, -Math.sqrt(3)))
    expect(pair(4).get(7)).toEqual(location(2, 0))
    expect(pair(5).has(7)).toBe(false)
    expect(pair(0).has(7)).toBe(false)
  })

  it("retains only intersections inside each curve's actual extent", () => {
    const figures = [
      point(1, -2, 1),
      point(2, 2, 1),
      point(3, 0, 0),
      point(4, 1, 0),
      point(5, 3, -1),
      point(6, 3, 3),
      shape(7, "segment", [1, 2]),
      shape(8, "circle", [3, 4]),
      shape(9, "intersection", [8, 7]),
      shape(10, "line", [3, 4]),
      shape(11, "intersection", [7, 10]),
      shape(12, "line", [5, 6]),
      shape(13, "intersection", [7, 12]),
      shape(14, "onCurve", [7]),
    ]
    expect(resolve(figures).get(9)).toEqual(location(0, 1))
    expect(resolve(figures).get(14)).toEqual(location(-2, 1))
    expect(resolve(figures).has(11)).toBe(false)
    expect(resolve(figures).has(13)).toBe(false)
    figures[0] = point(1, -2, 2)
    figures[1] = point(2, 2, 2)
    expect(resolve(figures).has(9)).toBe(false)
  })

  it("suppresses undefined constructions and their dependents", () => {
    const figures = [
      point(1, 0, 0),
      point(2, 0, 0),
      point(3, 1, 0),
      shape(4, "line", [1, 2]),
      shape(5, "circumcircle", [1, 2, 3]),
      shape(6, "angle", [1, 2, 3]),
      shape(7, "midpoint", [1, 4]),
      shape(8, "line", [1, 3]),
    ]
    expect([...resolve(figures).keys()]).toEqual([1, 2, 3, 8])
    const incompatible = [
      "onCurve",
      "segment",
      "circle",
      "circumcircle",
      "midpoint",
      "intersection",
      "parallel",
      "perpendicular",
      "bisector",
      "angle",
      "distance",
      "polygon",
    ] as const
    expect([
      ...resolve([
        ...figures,
        ...incompatible.map((kind, index) => shape(index + 9, kind, [1])),
      ]).keys(),
    ]).toEqual([1, 2, 3, 8])
  })

  it("omits a clipped segment that falls completely beyond the viewport", () => {
    const segment = resolve([
      point(1, 5, 0),
      point(2, 6, 0),
      shape(3, "segment", [1, 2]),
    ]).get(3)
    if (segment?.type !== "line") throw Error()
    expect(
      lineBounds(segment, { left: -1, right: 1, top: -1, bottom: 1 })
    ).toBeUndefined()
  })
})
