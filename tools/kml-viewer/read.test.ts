// @vitest-environment jsdom

import { createZip } from "@workspace/archive/write-zip"
import { describe, expect, it } from "vitest"
import { example } from "./example"
import { KmlLimitError, readDocument } from "./document"
import { openFile, readFeatures } from "./read"

const kml = (name: string, text = example) => new File([text], name)

async function kmz(files: File[]) {
  const blob = await createZip(
    files.map((file) => ({ file, path: file.name })),
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([blob], "map.kmz")
}

describe("KML viewer files", () => {
  it("limits the main document size for both plain and archived KML when requested", async () => {
    const file = kml("doc.kml")
    for (const input of [file, await kmz([file])]) {
      await expect(readDocument(input, file.size)).resolves.toBe(example)
      await expect(readDocument(input, file.size - 1)).rejects.toThrow(
        KmlLimitError
      )
    }
  })

  it("reads placemarks, routes, polygons and attributes", async () => {
    const features = await openFile(kml("map.kml"))
    expect(features.map(({ geometry }) => geometry?.type)).toEqual([
      "Point",
      "LineString",
      "Polygon",
    ])
    expect(features[0]?.properties).toMatchObject({
      name: "San Francisco Ferry Building",
      Opened: "1898",
    })
  })

  it("reads UTF-16 KML with its XML byte order mark", async () => {
    const bytes = new Uint8Array((example.length + 1) * 2)
    const view = new DataView(bytes.buffer)
    view.setUint16(0, 0xfeff, true)
    for (let i = 0; i < example.length; i++) {
      view.setUint16((i + 1) * 2, example.charCodeAt(i), true)
    }
    const file = new File([bytes], "map.kml")
    expect(await openFile(file)).toHaveLength(3)
    expect(await openFile(await kmz([file]))).toHaveLength(3)
  })

  it("prefers the root doc.kml and supports custom document names", async () => {
    const archive = await kmz([kml("other.kml", "<kml/>"), kml("doc.kml")])
    expect(await openFile(archive)).toHaveLength(3)
    expect(await openFile(await kmz([kml("map.kml")]))).toHaveLength(3)
  })

  it("rejects broken files and reports empty vector documents", async () => {
    expect(() => readFeatures("<kml>")).toThrow("Invalid XML")
    expect(readFeatures("<kml><NetworkLink/></kml>")).toEqual([])
    await expect(openFile(await kmz([kml("readme.txt")]))).rejects.toThrow(
      "Missing KML document"
    )
  })
})
