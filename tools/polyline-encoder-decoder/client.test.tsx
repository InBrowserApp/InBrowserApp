import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { convert, route } from "./polyline"
import m from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: () => <div role="region" />,
}))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const code = "_p~iF~ps|U_ulLnnqC_mqNvxq\x60@"
const six = "_izlhA~rlgdF_{geC~ywl@_kwzCn\x60{nI"
const coords = "38.5, -120.2\n40.7, -120.95\n43.252, -126.453"

test("matches Google and polyline6 examples and rounds halves away from zero", () => {
  for (const [precision, raw] of [
    [5, code],
    [6, six],
  ] as const) {
    expect(convert(raw, "decode", precision)?.output).toBe(coords)
    expect(convert(coords, "encode", precision)?.output).toBe(raw)
  }
  expect(
    convert("\n０，０\r\n0,000005; -0,000005\n", "encode", 5)?.points
  ).toEqual([
    [0, 0],
    [-0.00001, 0.00001],
  ])
  expect(convert("????", "decode", 5)?.output).toBe("0, 0\n0, 0")
  expect(convert("_gdtjD~niivI~niivI__tsmT", "decode", 6)?.output).toBe(
    "90, -180\n-90, 180"
  )
})
test("rejects a truncated pair, invalid alphabet, overlong chunks, out of range and large inputs", () => {
  for (const raw of [
    "?",
    "_",
    "______??",
    "_??",
    "!?",
    "🗺",
    six,
    "?~fsia@??@@",
  ])
    expect(convert(raw, "decode", 5)?.error).toBe("invalid")
  expect(convert("42,13\n\n91,100", "encode", 5)).toEqual({
    error: "line",
    line: 3,
  })
  expect(convert("0,181", "encode", 6)?.error).toBe("line")
  expect(convert(" ", "decode", 5)).toBeUndefined()
  expect(convert("\u200f", "encode", 5)).toBeUndefined()
  for (const raw of [" ".repeat(500001), "??".repeat(10001)])
    expect(convert(raw, "decode", 5)?.error).toBe("limit")
  expect(convert("0,0\n".repeat(10001), "encode", 6)?.error).toBe("limit")
  expect(convert("??".repeat(10000), "decode", 6)?.points).toHaveLength(10000)
})
test("wraps the preview and its endpoints without changing the source", () => {
  expect(route([[12, 34]])).toHaveLength(1)
  const points = convert("1, 179\n3, -179\n1, 179", "encode", 5)!.points!
  expect(route(points)[1]?.geometry).toEqual({
    type: "LineString",
    coordinates: [
      [179, 1],
      [181, 3],
      [179, 1],
    ],
  })
  expect(route(points.slice(0, 2))[0]?.geometry).toMatchObject({
    coordinates: [
      [179, 1],
      [181, 3],
    ],
  })
  expect(points[1]).toEqual([-179, 3])
  const halfTurns = convert("0,0\n20,180\n0,0", "encode", 5)!.points!
  expect(route(halfTurns)[1]?.geometry).toMatchObject({
    coordinates: halfTurns,
  })
})
test("converts in both directions, copies, clears and hides stale results on error", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Client messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const box = (name: string) => screen.getByLabelText<HTMLTextAreaElement>(name)
  const edit = (name: string, value: string) =>
    fireEvent.change(box(name), { target: { value } })
  click(m.decode)
  click(m.example)
  expect(box(m.code).selectionStart).toBe(0)
  expect(box(m.code).selectionEnd).toBe(code.length)
  expect(box(m.coords).value).toBe(coords)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith(coords)
  click(m.encode)
  expect(box(m.code).value).toBe(code)
  edit(m.precision, "6")
  expect(box(m.code).value).toBe(six)
  edit(m.coords, "bad")
  screen.getByText(m.line.replace("{n}", "1"))
  expect(screen.queryByRole("region")).toBeNull()
  click(m.clear)
  click(m.example)
  expect(box(m.code).value).toBe(six)
  click(m.decode)
  edit(m.code, "?")
  screen.getByText(m.invalid)
  expect(box(m.coords).value).toBe("")
  click(m.encode)
  expect(box(m.coords).value).toBe("")
  click(m.decode)
  expect(box(m.code).value).toBe("?")
  click(m.clear)
  click(m.encode)
  edit(m.precision, "5")
  const precise = "38.123456, -120.654321"
  edit(m.coords, precise)
  click(m.decode)
  expect(box(m.coords).value).toBe("38.12346, -120.65432")
  click(m.encode)
  expect(box(m.coords).value).toBe(precise)
  edit(m.precision, "6")
  click(m.decode)
  expect(box(m.coords).value).toBe(precise)
})
