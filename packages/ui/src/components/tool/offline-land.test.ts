import { expect, it } from "vitest"
import { worldLand } from "./offline-land"

it("keeps the land closed without drawing lines across the map or losing the Antarctic cap", () => {
  const polygons = worldLand.features.flatMap(
    ({ geometry }) => geometry.coordinates
  )
  expect(polygons.length).toBeGreaterThan(125)
  expect(polygons.some((polygon) => polygon.length > 1)).toBe(true)
  expect(
    polygons.some((polygon) => polygon[0]?.some(([, lat]) => lat === -90))
  ).toBe(true)
  for (const polygon of polygons) {
    for (const ring of polygon) {
      expect(ring[0]).toEqual(ring.at(-1))
      for (const [index, [lon, lat]] of ring.entries()) {
        expect(Math.abs(lon!)).toBeLessThanOrEqual(180)
        if (index > 0 && (lat !== -90 || ring[index - 1]![1] !== -90)) {
          expect(Math.abs(lon! - ring[index - 1]![0]!)).toBeLessThanOrEqual(180)
        }
      }
    }
  }
})
