// @vitest-environment jsdom

import { applyMapshaper } from "@workspace/geospatial/mapshaper"
import { afterEach, expect, it, vi } from "vitest"

vi.mock("@workspace/geospatial/mapshaper", () => ({ applyMapshaper: vi.fn() }))

afterEach(() => vi.restoreAllMocks())

async function work(text: string) {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  await import("./simplify.worker")
  await self.onmessage!(
    new MessageEvent("message", {
      data: { file: new File([text], "input.geojson"), percentage: 25 },
    })
  )
  return post.mock.lastCall?.[0]
}

const source = '{"type":"LineString","coordinates":[[0,0],[1,1],[2,2]]}'
const simplified =
  '{"type":"Feature","id":0,"properties":null,"geometry":{"type":"LineString","coordinates":[[0,0],[2,2]]}}'

it("posts the resulting file and stats from both string and binary outputs", async () => {
  vi.mocked(applyMapshaper).mockResolvedValueOnce({
    "result.geojson": simplified,
  })
  vi.mocked(applyMapshaper).mockResolvedValueOnce({
    "result.geojson": new TextEncoder().encode(simplified),
  })
  expect(await work(source)).toMatchObject({
    kind: "result",
    result: {
      original: { vertices: 3 },
      simplified: { vertices: 2 },
      percentage: 25,
    },
  })
  expect(await work(source)).toMatchObject({
    kind: "result",
    result: { original: { vertices: 3 }, simplified: { vertices: 2 } },
  })
  expect(vi.mocked(applyMapshaper).mock.calls[0]?.[0]).toContain(
    "-simplify 25% keep-shapes"
  )
})

it("reports an actionable invalid input category", async () => {
  expect(await work("bad")).toEqual({ kind: "error", error: "invalid" })
  expect(await work('{"type":"Point","coordinates":[300,20]}')).toEqual({
    kind: "error",
    error: "invalidCoordinates",
  })
})
