import { FitBaseType, FitEncoder } from "fit-file-parser"
import { describe, expect, it } from "vitest"
import { example } from "./example"
import { exportGpx, mapFeatures, readFit } from "./fit"

const start = FitEncoder.toFitTimestamp(new Date("2024-05-15T09:00:00Z"))

function time(seconds: number) {
  return {
    number: 253,
    value: start + seconds,
    size: 4,
    baseType: FitBaseType.Uint32,
  }
}

function coordinate(number: number, degrees: number) {
  return {
    number,
    value: Math.round(degrees * (2 ** 31 / 180)),
    size: 4,
    baseType: FitBaseType.Sint32,
  }
}

function fitFile(type = 4) {
  return new FitEncoder().writeMessage(0, [
    { number: 0, value: type, size: 1, baseType: FitBaseType.Enum },
  ])
}

describe("FIT viewer", () => {
  it("decodes the example and exports a GPX with coordinates, elevation, and time", async () => {
    const fit = await readFit(
      Uint8Array.from(atob(example), (byte) => byte.charCodeAt(0)).buffer
    )
    expect(fit).toMatchObject({
      gpsPoints: 10,
      distance: 4268,
      duration: 810,
      heartRate: 135,
    })
    expect(mapFeatures(fit.segments)[0]?.geometry.type).toBe("LineString")

    const xml = new DOMParser().parseFromString(
      exportGpx(fit.segments, "Harbor & <park>"),
      "application/xml"
    )
    expect(xml.documentElement.namespaceURI).toBe(
      "http://www.topografix.com/GPX/1/1"
    )
    expect(xml.querySelector("name")?.textContent).toBe("Harbor & <park>")
    expect(xml.querySelectorAll("trkpt")).toHaveLength(10)
    expect(Number(xml.querySelector("trkpt")?.getAttribute("lon"))).toBeCloseTo(
      -122.45,
      6
    )
    expect(xml.querySelector("trkpt ele")?.textContent).toBe("2")
    expect(xml.querySelector("trkpt time")?.textContent).toBe(
      "2024-05-15T09:00:00.000Z"
    )
    expect(xml.querySelector("extensions")).toBeNull()
  })

  it("splits on a missing position and a timer restart without losing isolated points", async () => {
    const encoder = fitFile()
    encoder.writeMessage(20, [time(0), coordinate(0, 0), coordinate(1, 0)])
    encoder.writeMessage(20, [time(1)])
    encoder.writeMessage(20, [time(2), coordinate(0, 1), coordinate(1, 1)])
    encoder.writeMessage(21, [
      time(3),
      { number: 0, value: 0, size: 1, baseType: FitBaseType.Enum },
      { number: 1, value: 0, size: 1, baseType: FitBaseType.Enum },
    ])
    encoder.writeMessage(20, [time(4), coordinate(0, 2), coordinate(1, 2)])
    const fit = await readFit(encoder.close().buffer as ArrayBuffer)

    expect(fit.segments.map((segment) => segment.length)).toEqual([1, 1, 1])
    expect(mapFeatures(fit.segments)[0]?.geometry).toEqual({
      type: "Point",
      coordinates: [0, 0],
    })
    expect(exportGpx(fit.segments, "Route")).toContain(
      '<trkpt lat="0" lon="0"><time>'
    )
  })

  it("handles indoor recordings and rejects invalid or unrelated FIT files", async () => {
    const indoor = fitFile().writeMessage(20, [
      time(0),
      { number: 3, value: 120, size: 1, baseType: FitBaseType.Uint8 },
    ])
    await expect(
      readFit(indoor.close().buffer as ArrayBuffer)
    ).resolves.toMatchObject({
      gpsPoints: 0,
      segments: [],
      heartRate: 120,
    })
    await expect(
      readFit(fitFile(5).close().buffer as ArrayBuffer)
    ).rejects.toThrow("Unsupported FIT file type")
    await expect(readFit(new ArrayBuffer(0))).rejects.toBeDefined()
  })

  it("uses course name and ending distance from records", async () => {
    const name = FitEncoder.string("Climb")
    const course = fitFile(6)
      .writeMessage(31, [
        {
          number: 5,
          value: name,
          size: name.length,
          baseType: FitBaseType.String,
        },
      ])
      .writeMessage(20, [
        { ...time(0), value: 10 },
        coordinate(0, 0),
        coordinate(1, 0),
        { number: 5, value: 23000, size: 4, baseType: FitBaseType.Uint32 },
      ])
    const fit = await readFit(course.close().buffer as ArrayBuffer)
    expect(fit).toMatchObject({ name: "Climb", distance: 230, gpsPoints: 1 })
    expect(exportGpx(fit.segments, fit.name!)).toContain(
      '<trkpt lat="0" lon="0"></trkpt>'
    )
  })

  it("keeps the parts of a chained FIT in separate segments", async () => {
    const bytes = Uint8Array.from(atob(example), (byte) => byte.charCodeAt(0))
    const chained = new Uint8Array(bytes.length * 2)
    chained.set(bytes)
    chained.set(bytes, bytes.length)
    const fit = await readFit(chained.buffer)
    expect(fit.segments).toHaveLength(2)
    expect(fit).toMatchObject({ gpsPoints: 20, duration: 1620, distance: 8536 })
  })
})
