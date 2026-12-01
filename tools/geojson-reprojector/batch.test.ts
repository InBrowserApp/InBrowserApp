// @vitest-environment jsdom

import { strFromU8, unzipSync } from "fflate"
import { expect, it } from "vitest"
import { runBatch } from "./batch"

const source = '{"type":"Point","coordinates":[2,45,6]}'

it("keeps partial successes, deduplicates archive entries, and identifies invalid input files", async () => {
  const result = await runBatch({
    files: [
      new File([source], "same.geojson"),
      new File(["{"], "bad.geojson"),
      new File([source], "SAME.json"),
    ],
    source: "",
    target: "EPSG:3857",
  })
  if (!("items" in result)) throw new Error("Expected a projected batch")
  expect(result.items[1]).toEqual({
    input: "bad.geojson",
    error: "invalidFile",
  })
  const archive = unzipSync(result.archive!)
  expect(Object.keys(archive)).toEqual([
    "same-epsg-3857.geojson",
    "SAME-epsg-3857-2.geojson",
  ])
  expect(
    JSON.parse(strFromU8(archive["same-epsg-3857.geojson"]!)).coordinates[2]
  ).toBe(6)
})

it("validates the selected target before reading files", async () => {
  const result = await runBatch({ files: [], source: "", target: "EPSG:0" })
  expect(result).toEqual({ error: "targetError" })
})
