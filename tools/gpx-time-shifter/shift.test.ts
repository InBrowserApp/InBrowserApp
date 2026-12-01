import { readGpxFile } from "@workspace/geospatial/gpx"
import { describe, expect, it } from "vitest"
import { example } from "./example"
import { correction, readTrack, writeShifted, type Adjustment } from "./shift"

function adjust(xml: string, adjustment: Adjustment) {
  const track = readTrack(xml)
  const result = correction(track, adjustment)
  if (typeof result === "string") return result
  return writeShifted(track, result)
}

function track(...times: string[]) {
  return `<gpx><trk><trkseg>${times.map((time) => `<trkpt><time>${time}</time></trkpt>`).join("")}</trkseg></trk></gpx>`
}

describe("reading GPX track timestamps", () => {
  it("keeps legacy-encoded names when writing UTF-8 output", async () => {
    const xml = `<?xml version="1.0" encoding="ISO-8859-1"?>${track("2026-01-01T00:00:00Z").replace("<trk>", "<trk><name>Café Été</name>")}`
    const file = new Blob([Uint8Array.from(xml, (char) => char.charCodeAt(0))])
    const decoded = await readGpxFile(file)
    expect(
      adjust(decoded, { mode: "offset", offset: "1", unit: "seconds" })
    ).toBe(xml.replace("ISO-8859-1", "UTF-8").replace("00:00:00Z", "00:00:01Z"))
  })

  it("keeps routes, waypoints, metadata, extensions and GPX prefixes in the source", () => {
    const xml = `\uFEFF<?xml version="1.0" encoding="UTF-16"?>\r\n<g:gpx xmlns:g="http://www.topografix.com/GPX/1/1" xmlns:e="urn:track-example"><g:metadata><g:name>山水🌲</g:name><g:time>2026-04-12T10:00:00Z</g:time></g:metadata><g:wpt><g:time>2026-04-12T11:00:00Z</g:time></g:wpt><g:rte><g:rtept><g:time>2026-04-12T12:00:00Z</g:time></g:rtept></g:rte><g:trk><!-- Keep me --><g:trkseg><g:trkpt><e:time>extension time</e:time><g:time>2026-04-12T18:10:20+08:00</g:time></g:trkpt><g:trkpt/></g:trkseg></g:trk></g:gpx>`
    expect(adjust(xml, { mode: "offset", offset: "2", unit: "hours" })).toBe(
      xml
        .replace("UTF-16", "UTF-8")
        .replace("2026-04-12T18:10:20+08:00", "2026-04-12T12:10:20Z")
    )
  })

  it("supports GPX 1.0, a missing zone, XML entities and 24:00", () => {
    const xml = track(
      "2000-02-29T24:00:00.000",
      "2000-03-01T00:00:00&#90;"
    ).replace("<gpx>", '<gpx xmlns="http://www.topografix.com/GPX/1/0">')
    const expected = xml
      .replace("2000-02-29T24:00:00.000", "2000-03-01T00:01:00Z")
      .replace("2000-03-01T00:00:00&#90;", "2000-03-01T00:01:00Z")
    expect(adjust(xml, { mode: "offset", offset: "+1", unit: "minutes" })).toBe(
      expected
    )
  })

  it("distinguishes malformed GPX, missing timestamps and invalid timestamps", () => {
    expect(() => readTrack("<gpx>")).toThrow("invalid")
    expect(() => readTrack("<other/>")).toThrow("invalid")
    expect(() =>
      readTrack("<gpx><wpt><time>2026-01-01T00:00:00Z</time></wpt></gpx>")
    ).toThrow("empty")
    for (const time of [
      "2026-02-29T00:00:00Z",
      "",
      "<a>2026-01-01T00:00:00Z</a>",
    ]) {
      expect(() => readTrack(track(time))).toThrow("invalidTime")
    }
  })
})

describe("correcting GPX timestamps", () => {
  it("moves every segment and preserves differences, UTC offsets and fractional seconds", () => {
    const output = adjust(example, {
      mode: "offset",
      offset: "−٠٫٥",
      unit: "minutes",
    })
    expect(output).toContain(
      "<metadata><name>Bay walk</name><time>2026-04-12T09:00:00Z</time>"
    )
    for (const time of [
      "08:59:30.125",
      "09:04:30.25",
      "09:11:30.375",
      "09:15:30.5",
    ]) {
      expect(output).toContain(`<time>2026-04-12T${time}Z</time>`)
    }
  })

  it("shifts high-precision times exactly across the Unix epoch", () => {
    expect(
      adjust(track("1970-01-01T00:00:00.000000001Z"), {
        mode: "offset",
        offset: "-.000000002",
        unit: "seconds",
      })
    ).toBe(track("1969-12-31T23:59:59.999999999Z"))
  })

  it("anchors to the first timestamp in file order even when times are out of order", () => {
    const input = track(
      "2026-04-12T09:00:10.12345678Z",
      "2026-04-12T09:00:01.1+00:00"
    )
    expect(
      adjust(input, { mode: "anchor", anchor: "2026-04-13 13:00:00.01234567Z" })
    ).toBe(
      track("2026-04-13T13:00:00.01234567Z", "2026-04-13T12:59:50.98888889Z")
    )
  })

  it("validates the entire timestamp range including unsorted points", () => {
    const input = track(
      "2026-04-12T09:00:00Z",
      "9999-12-31T23:59:59.9Z",
      "0001-01-01T00:00:00Z"
    )
    expect(
      adjust(input, { mode: "offset", offset: ".1", unit: "seconds" })
    ).toBe("range")
    expect(
      adjust(input, { mode: "offset", offset: "-.1", unit: "seconds" })
    ).toBe("range")
    expect(
      adjust(input, { mode: "offset", offset: "invalid", unit: "minutes" })
    ).toBe("offsetInvalid")
    expect(adjust(input, { mode: "anchor", anchor: "2026-02-30 08:00" })).toBe(
      "anchorInvalid"
    )
    expect(
      adjust(track("0001-01-01T00:00:00Z"), {
        mode: "anchor",
        anchor: "9999-12-31 23:59",
      })
    ).toBe(track("9999-12-31T23:59:00Z"))
  })
})
