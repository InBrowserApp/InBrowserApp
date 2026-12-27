// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"
import { TrackLimitError, readTrack, exportGpx } from "./core/gpx"
import Client from "./client"
import m from "./messages/en.json"
import { example } from "./example"
import "./worker"
class TestWorker {
  terminate = vi.fn()
  onmessage!: (e: MessageEvent) => void
  postMessage(file: File) {
    void self.onmessage!(new MessageEvent("message", { data: file }))
  }
  constructor() {
    vi.spyOn(self, "postMessage").mockImplementation((data) =>
      this.onmessage(new MessageEvent("message", { data }))
    )
  }
}

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
const segment = (...pairs: number[][]) =>
  "<trkseg>" +
  pairs.map(([lat, lon]) => `<trkpt lat="${lat}" lon="${lon}"/>`).join("") +
  "</trkseg>"
const gpx = (s: string) => "<gpx><trk>" + s + "</trk></gpx>"

import { schedule, clock } from "./core/timing"
const anchor = "2024-02-29T09:00"
const start = Date.parse(anchor + "Z")
test("places time after elevation, expands empty points and preserves foreign data", () => {
  const head =
    '<?xml version="1.0" encoding="UTF-16"?>\r\n<g:gpx xmlns:g="http://www.topografix.com/GPX/1/1" xmlns:x="urn:test"><g:metadata><g:name>🚲 &amp; 🛶</g:name></g:metadata><g:wpt lat="42" lon="50"/><g:rte><g:rtept lat="1" lon="3"/></g:rte><g:trk><g:trkseg>'
  const tail = "</g:trkseg></g:trk></g:gpx>"
  const a = '<g:trkpt lat="0" lon="0"'
  const b = '<g:trkpt lat="0" lon="1"><g:ele>12</g:ele>'
  const c = '<g:trkpt lat="0" lon="3"><g:ele>8</g:ele>'
  const ext =
    "<g:extensions><x:time>unchanged</x:time></g:extensions></g:trkpt>"
  const track = readTrack(
    head + a + "/>" + b + ext + c + "<g:time>old</g:time>" + ext + tail
  )
  expect(track.replace).toBe(true)
  expect(exportGpx(track, start, 1800000)).toBe(
    head.replace("UTF-16", "UTF-8") +
      a +
      "><g:time>2024-02-29T09:00:00.000Z</g:time></g:trkpt>" +
      b +
      "<g:time>2024-02-29T09:10:00.000Z</g:time>" +
      ext +
      c +
      "<g:time>2024-02-29T09:30:00.000Z</g:time>" +
      ext +
      tail
  )
})
test("ignores gaps, including across tracks, and respects the antimeridian", () => {
  const t = readTrack(
    gpx(
      segment([0, 179], [0, -179], [0, -179]) +
        "</trk><trk>" +
        segment([0, 0], [0, 2])
    )
  )
  expect(t.distance).toBeCloseTo(((4 * Math.PI) / 180) * 6371008.8, 5)
  expect(exportGpx(t, start, 1002).match(/09:00:00.501Z/g)).toHaveLength(3)
})
test("rejects malformed or ambiguous GPX", () => {
  for (const s of [
    "<gpx>",
    "<bad/>",
    "<!DOCTYPE gpx><gpx/>",
    '<gpx xmlns="x"/>',
    gpx(segment([91, 0])),
    gpx(segment([0, -181])),
    gpx("<trkseg><trkpt/></trkseg>"),
    gpx('<trkseg><trkpt lat="1" lon="2"><time/><time/></trkpt></trkseg>'),
  ])
    expect(() => readTrack(s)).toThrow(/Invalid|Unsupported|unclosed/i)
})
test("bounds the number of points", () => {
  expect(() =>
    readTrack(
      gpx("<trkseg>" + '<trkpt lat="0" lon="1"/>'.repeat(200001) + "</trkseg>")
    )
  ).toThrow(TrackLimitError)
}, 20000)
test("schedules in UTC with localized speeds, minutes and miles", () => {
  expect(schedule(6000, anchor, "speed", "12", "km/h", "en")).toEqual({
    start,
    duration: 1800000,
    finish: "2024-02-29T09:30:00.000Z",
  })
  expect(schedule(1609.344, anchor, "speed", "2,5", "mph", "de")).toMatchObject(
    { duration: 1440000 }
  )
  expect(
    schedule(1, "2024-02-29T23:59:59", "minutes", "1.5", "mph", "en")
  ).toMatchObject({ finish: "2024-03-01T00:01:29.000Z" })
  expect(clock(99000001)).toBe("27:30:00.001")
})
test("requires a real start and a positive representable duration", () => {
  for (const a of [
    "",
    "0000-01-01T00:00",
    "2024-13-31T00:00",
    "2025-02-29T00:00",
  ])
    expect(schedule(1, a, "speed", "12", "mph", "en")).toBe("badStart")
  for (const v of ["0", "bad"])
    expect(schedule(1, anchor, "speed", v, "mph", "en")).toBe("positive")
  for (const v of ["1e-9", "1e20"])
    expect(schedule(1, anchor, "minutes", v, "mph", "en")).toBe("range")
})
function button(name: string) {
  return screen.getByRole("button", { name })
}
test("previews a file, validates settings and downloads a copy", async () => {
  vi.stubGlobal("Worker", TestWorker)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  await screen.findByText("0:30:00")
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(m.start, "")
  screen.getByText(m.badStart)
  edit(m.start, anchor)
  edit(m.unit, "mph")
  edit(m.speed, "-2")
  screen.getByText(m.positive)
  expect(button(m.download)).toHaveProperty("disabled", true)
  edit(m.method, "minutes")
  edit(m.minutes, "60")
  screen.getByText("2024-02-29 10:00:00")
  fireEvent.click(button(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("example-estimated.gpx")
  expect(await blob.text()).toContain("2024-02-29T09:20:00.000Z")
})
test("clears previous downloads when a replacement fails", async () => {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  const input = container.querySelector("input[type=file]")!
  const pick = (file: Partial<File>) =>
    fireEvent.change(input, { target: { files: [file] } })
  for (const [xml, msg] of [
    ["<gpx/>", m.empty],
    [gpx(segment([0, 0])), m.stationary],
    ["<bad/>", m.invalid],
  ] as const) {
    pick(new File([xml], "bad.gpx"))
    await screen.findByText(msg)
  }
  pick(new File([exportGpx(readTrack(example), start, 60000)], "local.GPX"))
  await screen.findByText("local.GPX")
  await screen.findByText(m.replace)
  pick(new File(["<bad/>"], "invalid.gpx"))
  expect(screen.queryByRole("button", { name: m.download })).toBeNull()
  await screen.findByText(m.invalid)
  expect(screen.queryByText(m.replace)).toBeNull()
  pick({ name: "large.gpx", size: 32 * 1024 * 1024 + 1 })
  await screen.findByText(m.large)
  vi.stubGlobal("Worker", undefined)
  pick(new File([example], "loop.gpx"))
  await screen.findByText(m.invalid)
})
test("normalizes native input and ignores distance noise at equivalent coordinates", () => {
  expect(
    schedule(6000, "2024-02-29T09:00:00.123", "speed", "１２．０", "km/h", "ja")
  ).toMatchObject({ finish: "2024-02-29T09:30:00.123Z" })
  expect(
    readTrack(gpx(segment([90, 0], [90, 120]) + segment([0, -180], [0, 180])))
      .distance
  ).toBe(0)
})
test("terminates the prior export and ignores late replies when replacing a file", () => {
  const workers: DeferredWorker[] = []
  class DeferredWorker {
    terminate = vi.fn()
    postMessage = vi.fn()
    onmessage!: (e: MessageEvent) => void
    onerror!: () => void
    constructor() {
      workers.push(this)
    }
  }
  vi.stubGlobal("Worker", DeferredWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  const first = workers[0]!
  act(() =>
    first.onmessage(
      new MessageEvent("message", {
        data: { count: 2, distance: 1000, replace: false },
      })
    )
  )
  fireEvent.click(button(m.download))
  expect(button(m.download)).toHaveProperty("disabled", true)
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [new File([""], "other.gpx")] },
  })
  expect(first.terminate).toHaveBeenCalledOnce()
  act(() => first.onmessage(new MessageEvent("message", { data: new Blob() })))
  expect(downloadBlob).not.toHaveBeenCalled()
  act(() => workers[1]!.onerror())
  screen.getByText(m.invalid)
})
