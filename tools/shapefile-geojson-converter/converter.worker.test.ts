// @vitest-environment jsdom

import { applyMapshaper } from "@workspace/geospatial/mapshaper"
import { readShapefiles } from "@workspace/geospatial/shapefile"
import { unzipSync } from "fflate"
import { afterEach, expect, it, vi } from "vitest"

vi.mock("@workspace/geospatial/mapshaper", () => ({ applyMapshaper: vi.fn() }))
vi.mock("@workspace/geospatial/shapefile", () => ({ readShapefiles: vi.fn() }))

afterEach(() => {
  vi.restoreAllMocks()
})

async function run(data: File[] | "example") {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  await import("./converter.worker")
  await self.onmessage!(new MessageEvent("message", { data }))
  return post.mock.calls[0]
}

it("converts the example and an uploaded GeoJSON to a downloadable archive", async () => {
  vi.mocked(applyMapshaper).mockResolvedValue({
    "layer.shp": Uint8Array.of(1, 2),
    "layer.cpg": "UTF-8",
  })
  const [result, transfer] = (await run("example"))!
  expect(result.kind).toBe("shapefile")
  expect(transfer).toEqual([result.zip.buffer])
  expect(unzipSync(result.zip)["layer.shp"]).toEqual(Uint8Array.of(1, 2))
  const file = new File(
    ['{"type":"Point","coordinates":[12,40]}'],
    "place.geojson"
  )
  await self.onmessage!(new MessageEvent("message", { data: [file] }))
  expect(vi.mocked(self.postMessage).mock.lastCall?.[0].layer.name).toBe(
    "place"
  )
})

it("converts the matching file set into layers with the shared reader", async () => {
  const layers: ReturnType<typeof readShapefiles> = [
    { name: "places", features: [], placement: "empty" },
  ]
  vi.mocked(readShapefiles).mockReturnValue([...layers])
  const files = [
    new File([Uint8Array.of(1)], "places.shp"),
    new File([Uint8Array.of(2)], "places.dbf"),
  ]
  const [result] = (await run(files))!
  expect(result).toEqual({ kind: "geojson", layers })
  expect(
    vi.mocked(readShapefiles).mock.calls[0]?.[0].map(({ name }) => name)
  ).toEqual(["places.shp", "places.dbf"])
})

it("returns a localized error category when the file cannot be converted", async () => {
  const file = new File(
    ['{"type":"Point","coordinates":[254,30]}'],
    "projected.geojson"
  )
  expect((await run([file]))?.[0]).toEqual({
    kind: "error",
    error: "invalidCoordinates",
  })
  await self.onmessage!(
    new MessageEvent("message", { data: [new File(["not JSON"], "bad.json")] })
  )
  expect(vi.mocked(self.postMessage).mock.lastCall?.[0]).toEqual({
    kind: "error",
    error: "invalid",
  })
})

it("does not silently ignore a GeoJSON file in a mixed selection", async () => {
  const files = [
    new File(['{"type":"Point","coordinates":[12,40]}'], "place.geojson"),
    new File([], "places.shp"),
  ]
  expect((await run(files))?.[0]).toEqual({ kind: "error", error: "invalid" })
})
