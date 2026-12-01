import { zipSync, strToU8 } from "fflate"
import { describe, expect, it } from "vitest"
import { readScore } from "./read-score"

const xml =
  "<score-partwise><work><work-title>Été</work-title></work></score-partwise>"

describe("read MusicXML source", () => {
  it("reads XML as UTF-8 and honors BOMs and the declared legacy encoding", async () => {
    expect(await readScore(new File([xml], "score.musicxml"))).toBe(xml)
    const legacy = '<?xml version="1.0" encoding="ISO-8859-1"?>' + xml
    expect(
      await readScore(
        new File(
          [Uint8Array.from(legacy, (letter) => letter.charCodeAt(0))],
          "score.xml"
        )
      )
    ).toBe(legacy)

    for (const littleEndian of [true, false]) {
      const data = new ArrayBuffer((xml.length + 1) * 2)
      const view = new DataView(data)
      view.setUint16(0, 0xfeff, littleEndian)
      for (let i = 0; i < xml.length; i++)
        view.setUint16((i + 1) * 2, xml.charCodeAt(i), littleEndian)
      expect(await readScore(new File([data], "score.xml"))).toBe(xml)
    }
  })

  it("reads only the main score from the MXL container", async () => {
    const bytes = zipSync({
      "META-INF/container.xml": strToU8(
        '<container><rootfiles><rootfile full-path="scores/piece.xml"/></rootfiles></container>'
      ),
      "scores/piece.xml": strToU8(xml),
      "scores/other.xml": strToU8("<other/>"),
    })
    expect(
      await readScore(new File([new Uint8Array(bytes)], "piece.mxl"))
    ).toBe(xml)
  })

  it("rejects an MXL without a container or a score path", async () => {
    const noContainer = zipSync({ "score.xml": strToU8(xml) })
    await expect(
      readScore(new File([new Uint8Array(noContainer)], "broken.mxl"))
    ).rejects.toThrow("Missing MXL container")
    const wrongPath = zipSync({
      "META-INF/container.xml": strToU8(
        '<container><rootfiles><rootfile full-path="missing.xml"/></rootfiles></container>'
      ),
    })
    await expect(
      readScore(new File([new Uint8Array(wrongPath)], "broken.mxl"))
    ).rejects.toThrow("Missing MXL score")
    const noPath = zipSync({
      "META-INF/container.xml": strToU8("<container/>"),
    })
    await expect(
      readScore(new File([new Uint8Array(noPath)], "broken.mxl"))
    ).rejects.toThrow("Missing MXL score")
  })
})
