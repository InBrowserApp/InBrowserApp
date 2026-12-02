import { expect, test } from "vitest"
import { footballExample } from "./pitch"

test("starts with 11 players per side, one ball, and two demonstration paths", () => {
  expect(
    footballExample.markers.filter(({ kind }) => kind === "home")
  ).toHaveLength(11)
  expect(
    footballExample.markers.filter(({ kind }) => kind === "away")
  ).toHaveLength(11)
  expect(
    footballExample.markers.filter(({ kind }) => kind === "ball")
  ).toHaveLength(1)
  expect(
    new Set(
      [...footballExample.markers, ...footballExample.arrows].map(
        ({ id }) => id
      )
    ).size
  ).toBe(25)
})
