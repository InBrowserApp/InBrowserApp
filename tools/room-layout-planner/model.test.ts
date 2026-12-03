import { describe, expect, it } from "vitest"
import {
  doorFrame,
  exampleDoor,
  exampleFurniture,
  exampleRoom,
  exampleWalkway,
  fitDoor,
  furniture,
  layoutIssues,
} from "./model"
import type { Door } from "./model"

describe("room layout checks", () => {
  it("starts with an unobstructed example", () => {
    expect(
      layoutIssues(exampleRoom, exampleFurniture, exampleDoor, exampleWalkway)
    ).toEqual([])
  })

  it("checks pairs once and treats shared edges as clear", () => {
    const a = { ...furniture(1, "custom", 0, 0), width: 50, depth: 50 }
    const b = { ...a, id: 2, x: 50 }
    expect(layoutIssues(exampleRoom, [a, b], null, null)).toEqual([])
    const overlapping = { ...b, x: 49 }
    expect(layoutIssues(exampleRoom, [a, overlapping], null, null)).toEqual([
      { kind: "overlap", item: overlapping, other: a },
    ])
  })

  it("reports furniture and a walkway extending past the room", () => {
    const item = furniture(1, "custom", 410, 10)
    const guide = { ...exampleWalkway, x: -2, y: 300 }
    expect(layoutIssues(exampleRoom, [item], null, guide)).toEqual([
      { kind: "walkwayOutside" },
      { kind: "outside", item },
    ])
  })

  it("finds walkway obstructions", () => {
    const item = furniture(4, "custom", 202, 200)
    expect(layoutIssues(exampleRoom, [item], null, exampleWalkway)).toEqual([
      { kind: "walkwayBlocked", item },
    ])
  })

  const sweeps = [
    [{ wall: "top", hinge: "start" }, [52, 12], [28, 12]],
    [{ wall: "right", hinge: "end" }, [425, 119], [425, 142]],
    [{ wall: "bottom", hinge: "start" }, [52, 325], [28, 325]],
    [{ wall: "left", hinge: "end" }, [6, 119], [6, 142]],
  ] as const

  it.each(sweeps)(
    "uses the inward quadrant for %j",
    (placement, blocked, clear) => {
      const door: Door = { ...placement, offset: 40, width: 100 }
      const square = {
        ...furniture(2, "custom", ...blocked),
        width: 8,
        depth: 8,
      }
      expect(layoutIssues(exampleRoom, [square], door, null)).toEqual([
        { kind: "doorBlocked", item: square },
      ])
      expect(
        layoutIssues(
          exampleRoom,
          [{ ...square, x: clear[0], y: clear[1] }],
          door,
          null
        )
      ).toEqual([])
    }
  )

  it("keeps items beyond the arc clear even inside the door's bounding square", () => {
    const door: Door = { wall: "top", hinge: "start", offset: 0, width: 100 }
    const item = furniture(2, "custom", 80, 80)
    expect(layoutIssues(exampleRoom, [item], door, null)).toEqual([])
  })

  it("fits the door to a shorter wall and mirrors an end hinge", () => {
    const room = { width: 80, depth: 60 }
    const door: Door = { wall: "left", hinge: "end", offset: 17, width: 100 }
    expect(fitDoor(room, door)).toEqual({ ...door, width: 60, offset: 0 })
    expect(doorFrame(room, door)).toMatchObject({
      x: 0,
      y: 60,
      acrossY: -1,
      insideX: 1,
    })
  })
})
