// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"
import { readTrack, exportGpx, preview } from "./core/gpx"
import Client from "./client"
import m from "./messages/en.json"
import { example } from "./example"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: () => <div />,
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
const segment = (...pairs: number[][]) =>
  "<trkseg>" +
  pairs.map(([lat, lon]) => `<trkpt lat="${lat}" lon="${lon}"/>`).join("") +
  "</trkseg>"
const gpx = (s: string) => "<gpx><trk>" + s + "</trk></gpx>"

test("keeps bends, endpoints, source order and original vendor data", () => {
  const head =
    '<?xml version="1.0" encoding="UTF-16"?>\r\n<g:gpx xmlns:g="http://www.topografix.com/GPX/1/1" xmlns:x="urn:test"><g:metadata><g:name>🚲 &amp; 🛶</g:name></g:metadata><g:wpt lat="42" lon="50"/><g:rte><g:rtept lat="1" lon="3"/></g:rte><g:trk><g:trkseg>'
  const tail = "</g:trkseg></g:trk></g:gpx>"
  const start = '<g:trkpt lat="0" lon="0"/>'
  const drop = '<g:trkpt lat="0" lon="0.001"><g:ele>4</g:ele></g:trkpt>'
  const bend =
    '<g:trkpt lat="0" lon="0.002"><g:time>2026-06-01T00:00:00Z</g:time><g:extensions><x:hr>150</x:hr></g:extensions></g:trkpt>'
  const end = '<g:trkpt lat="0.01" lon="0.002"/>'
  const track = readTrack(head + start + drop + bend + end + tail)
  expect(exportGpx(track, 3)).toBe(
    head.replace("UTF-16", "UTF-8") + start + bend + end + tail
  )
  expect(exportGpx(track, 4)).toContain(drop)
})
test("applies a combined budget across separate segments without counting gaps", () => {
  const track = readTrack(
    gpx(
      segment([1, 1], [1, 1.5], [1, 2]) +
        segment([0, 0]) +
        segment() +
        segment([40, 30], [40, 31], [41, 31])
    )
  )
  expect(track.minimum).toBe(5)
  const reduced = preview(track, 5)
  expect(reduced.count).toBe(5)
  expect(reduced.distance).toBeLessThan(300000)
  expect(reduced.features.map((f) => f.geometry.type)).toEqual([
    "LineString",
    "Point",
    "LineString",
  ])
  expect(readTrack(exportGpx(track, 6)).total).toBe(6)
})
test("preserves a closed loop even at the minimum and handles duplicate samples", () => {
  const t = readTrack(example)
  expect(t.minimum).toBe(4)
  expect(preview(t, t.minimum).distance).toBeGreaterThan(4000)
  const repeats = readTrack(gpx(segment([0, 0], [0, 0], [0, 0], [0, 0])))
  expect(repeats.minimum).toBe(2)
  expect(preview(repeats, 2).distance).toBe(0)
})
test("unwraps antimeridian crossings only for display", () => {
  const t = readTrack(gpx(segment([0, 179], [0, 179.5], [0, -179])))
  const r = preview(t, 2)
  expect(r.features[0]!.geometry).toMatchObject({
    coordinates: [
      [179, 0],
      [181, 0],
    ],
  })
  expect(r.distance).toBeCloseTo(222390, 0)
  expect(exportGpx(t, 2)).toContain('lon="-179"')
})
test("rejects malformed XML and bad coordinates, skips foreign track-like tags", () => {
  for (const xml of [
    "<x/>",
    "<gpx>",
    "<gpx xmlns='bogus'/>",
    "<!DOCTYPE gpx><gpx/>",
    gpx(segment([91, 0])),
    gpx(segment([0, 181])),
    gpx('<trkseg><trkpt lat="0x7" lon="3"/></trkseg>'),
    gpx("<trkseg><trkpt/></trkseg>"),
  ])
    expect(() => readTrack(xml)).toThrow(/Invalid|Unsupported|unclosed/i)
  expect(
    readTrack(gpx('<trkseg><trkpt xmlns="urn:test"/></trkseg>')).total
  ).toBe(0)
})
function button(name: string) {
  return screen.getByRole("button", { name })
}
test("adjusts the budget, compares previews and exports a fresh GPX", async () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  const input = screen.getByRole("spinbutton")
  const set = (value: string) => fireEvent.change(input, { target: { value } })
  set("1")
  expect(button(m.download)).toHaveProperty("disabled", true)
  expect(button(m.original)).toHaveProperty("ariaPressed", "true")
  set("241")
  screen.getByText(m.unchanged)
  set("20")
  fireEvent.click(button(m.original))
  fireEvent.click(button(m.simplified))
  fireEvent.click(button(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("loop-simplified.gpx")
  expect(readTrack(await blob.text()).total).toBe(20)
})
test("rejects missing or irreducible tracks and ignores a stale selection", async () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const input = container.querySelector("input[type=file]")!
  const pick = (file: Partial<File>) =>
    fireEvent.change(input, { target: { files: [file] } })
  for (const [xml, msg] of [
    ["<gpx/>", m.empty],
    [gpx(segment([0, 0])), m.short],
    ["<bad/>", m.invalid],
  ] as const) {
    pick(new File([xml], "bad.gpx"))
    await screen.findByText(msg)
  }
  pick(new File([example], "local.GPX"))
  await screen.findByText("local.GPX")
  let finish!: (data: ArrayBuffer) => void
  const wait = new Promise<ArrayBuffer>((r) => {
    finish = r
  })
  let fail!: (e: Error) => void
  const bad = new Promise<ArrayBuffer>((_, reject) => {
    fail = reject
  })
  pick({ arrayBuffer: () => bad })
  pick({ arrayBuffer: () => wait })
  pick(new File([example], "loop.gpx"))
  await screen.findByText("loop.gpx")
  await act(async () => {
    finish(new ArrayBuffer(0))
    fail(new Error("read"))
  })
  screen.getByText("loop.gpx")
})
