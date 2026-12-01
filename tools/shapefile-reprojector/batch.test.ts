// @vitest-environment jsdom

import { strFromU8, unzipSync, zipSync } from "fflate"
import { describe, expect, it } from "vitest"
import { resolveCrs } from "@workspace/geospatial/crs"
import { runBatch } from "./batch"
import { exampleBatch } from "./example"
import { writePrj } from "./prj"

const target = "EPSG:3857"

describe("Shapefile batch projection", () => {
  it("opens an example batch and preserves raw DBF/CPG files in GIS-ready archives", async () => {
    const files = exampleBatch()
    const original = unzipSync(new Uint8Array(await files[0]!.arrayBuffer()))
    const result = await runBatch({ files, source: "", target })
    if (!("items" in result) || !result.archive)
      throw new Error("Expected a projected batch")
    const archive = unzipSync(result.archive)
    expect(Object.keys(archive)).toHaveLength(10)
    expect(archive["landmark-epsg-3857.dbf"]).toEqual(original["landmark.dbf"])
    expect(archive["landmark-epsg-3857.cpg"]).toEqual(original["landmark.cpg"])
    expect(strFromU8(archive["landmark-epsg-3857.prj"]!)).toContain(
      "Mercator_Auxiliary_Sphere"
    )
    const shp = archive["landmark-epsg-3857.shp"]!
    const view = new DataView(shp.buffer, shp.byteOffset, shp.byteLength)
    expect(view.getFloat64(112, true)).toBeCloseTo(255422.57162516622, 6)
    expect(view.getFloat64(120, true)).toBeCloseTo(6250868.901479604, 6)
    expect(view.getFloat64(128, true)).toBe(33)
    const river = archive["river-epsg-3857.shp"]!
    const riverView = new DataView(
      river.buffer,
      river.byteOffset,
      river.byteLength
    )
    expect(riverView.getFloat64(112, true)).toBeCloseTo(
      riverView.getFloat64(36, true),
      6
    )
    expect(riverView.getFloat64(128, true)).toBeCloseTo(
      riverView.getFloat64(52, true),
      6
    )
  })

  it("uses a source CRS override for loose files and handles invalid neighbours", async () => {
    const [file] = exampleBatch()
    const bytes = unzipSync(new Uint8Array(await file!.arrayBuffer()))[
      "landmark.shp"
    ]!
    const shape = new File([bytes], "landmark.shp")
    const zipped = new File([zipSync({ "broken.shx": bytes })], "broken.zip")
    const missing = await runBatch({ files: [shape], source: "", target })
    expect(missing).toEqual({
      items: [{ input: "landmark.shp", error: "sourceError" }],
    })
    const recovered = await runBatch({
      files: [shape, zipped],
      source: "EPSG:4326",
      target,
    })
    expect(recovered).toMatchObject({
      items: [
        { input: "broken.zip", error: "invalidFile" },
        { name: "landmark-epsg-3857.zip" },
      ],
    })
    expect(
      await runBatch({ files: [shape], source: "", target: "EPSG:0" })
    ).toEqual({ error: "targetError" })
  })

  it("rejects ambiguous loose datasets and preserves independent duplicate ZIPs", async () => {
    const [file] = exampleBatch()
    const entries = unzipSync(new Uint8Array(await file!.arrayBuffer()))
    const samples = [
      new File([entries["landmark.shp"]!], "road.shp"),
      new File([entries["landmark.shp"]!], "road.shp"),
      new File([entries["landmark.dbf"]!], "road.dbf"),
    ]
    const ambiguous = await runBatch({ files: samples, source: "4326", target })
    expect(ambiguous).toEqual({
      items: [
        { input: "road.shp", error: "invalidFile" },
        { input: "road.shp", error: "invalidFile" },
      ],
    })
    const independent = await runBatch({
      files: [file!, file!],
      source: "",
      target,
    })
    expect(independent).toMatchObject({
      items: [
        { name: "landmark-epsg-3857.zip" },
        { name: "landmark-epsg-3857-2.zip" },
      ],
    })
  })

  it("writes a named datum and zone for regional EPSG presets and accepts custom targets", () => {
    expect(writePrj(resolveCrs("EPSG:2154"))).toContain("D_RGF_1993")
    expect(writePrj(resolveCrs("EPSG:25832"))).toContain(
      'PARAMETER["Central_Meridian",9]'
    )
    expect(
      writePrj(resolveCrs("+proj=utm +zone=31 +datum=WGS84 +units=m"))
    ).toContain("UTM zone 31N")
    expect(
      writePrj(
        resolveCrs(
          'GEOGCS["WGS84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563]],PRIMEM["Greenwich",0],UNIT["degree",0.017453292519943295]]'
        )
      )
    ).toContain('GEOGCS["WGS84"')
  })
})
