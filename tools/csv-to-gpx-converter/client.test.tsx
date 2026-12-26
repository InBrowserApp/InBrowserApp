import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { parse } from "@workspace/record-csv/coordinates"
import { convert, type Kind } from "./core/convert"
import Converter from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
function run(text: string, kind: Kind = "waypoints") {
  const t = parse(text, m, "").table!
  return convert(t, t.mapping, kind)
}
test("preserves point order and escapes names in all three GPX structures", () => {
  const text =
    '\uFEFFname,LNG,Lat,elevation (m),timestamp\r\n"A & <B>, C",180,+.5,-1.,2024-02-29T10:30:00Z\r\n\r\n,-180,-90,,'
  for (const [kind, path] of [
    ["waypoints", "wpt"],
    ["route", "rte > rtept"],
    ["track", "trk > trkseg > trkpt"],
  ] as const) {
    const result = run(text, kind)
    expect(result.count).toBe(2)
    const doc = new DOMParser().parseFromString(result.xml!, "application/xml")
    const points = doc.querySelectorAll(path)
    expect(points).toHaveLength(2)
    expect(points[0]?.getAttribute("lon")).toBe("-180")
    expect(points[0]?.getAttribute("lat")).toBe("0.5")
    expect(points[0]?.querySelector("name")?.textContent).toBe("A & <B>, C")
    expect(points[0]?.querySelector("ele")?.textContent).toBe("-1")
    expect(points[1]?.children.length).toBe(0)
  }
})
test("maps headerless pairs, decimal commas and localized column names", () => {
  expect(run("1\t2\n3\t4").count).toBe(2)
  expect(run("lat;lon\n48,12;-2,34").xml).toContain('lat="48.12" lon="-2.34"')
  const t = parse(
    "经度,纬度\n-20,90",
    { ...m, latitude: "纬度", longitude: "经度" },
    ""
  )!.table!
  expect(convert(t, t.mapping, "waypoints").xml).toContain('lat="90" lon="-20"')
  const many = run("1,2\n".repeat(7))
  expect(many.count).toBe(7)
  expect(many.preview?.match(/<wpt /g)).toHaveLength(5)
})
test("recognizes decimal-comma pairs without headers and respects explicit choices", () => {
  for (const separator of [";", "\t"]) {
    const text = "48,12;-2,34\n49,15;-2,35".replaceAll(";", separator)
    expect(run(text).xml).toContain('lat="48.12" lon="-2.34"')
    expect(parse(text, m, ",").table?.columns).toHaveLength(3)
  }
  expect(run("\n,2;3,4\n1.2;7,8").xml).toContain('lat="0.2" lon="3.4"')
  expect(run("1,2,Lat,Long\n3,4,5,6").count).toBe(2)
  expect(run("lat,x\n1,2").error).toBe("mapping")
})
test("rejects partial exports and reports the first bad record", () => {
  for (const [record, error] of [
    ["1,2", "width"],
    [",1,,", "badLat"],
    ["90.00000000000000001,1,,", "badLat"],
    ["91,0,,", "badLat"],
    ["1,181,,", "badLon"],
    ["1,,,", "badLon"],
    ["1,2,x,", "badEle"],
    ["1,2,,2026-02-29T10:00:00Z", "badTime"],
  ]) {
    expect(run("lat,lon,ele,time\n1,2,,\n" + record)).toEqual({ error, row: 3 })
  }
  expect(run("lat,lon\n\n0,181")).toEqual({ error: "badLon", row: 3 })
  expect(run("lat,lon,time\n1,2,bad\n91,3,")).toEqual({
    error: "badTime",
    row: 2,
  })
  expect(run("lat,lon").error).toBe("empty")
  const t = parse("a,b\n1,2", m, ",", true).table!
  for (const [latitude, longitude] of [
    [-1, 0],
    [0, -1],
    [1, 1],
    [0, 3],
  ] as const)
    expect(
      convert(t, { ...t.mapping, latitude, longitude }, "track").error
    ).toBe("mapping")
})
test("limits large inputs and rejects invalid quotes", () => {
  expect(parse("", m, "")).toEqual({})
  for (const s of ['"broken,2', "lat", "\0,2"])
    expect(parse(s, m, "").error).toBe("invalid")
  for (const s of [
    "x".repeat(2000001),
    "1,2\n".repeat(500000),
    "1,2\n".repeat(20001),
    "a,".repeat(100),
  ])
    expect(parse(s, m, "").error).toBe("limit")
})
test("changes output and optional mapping, clears preview on failure", () => {
  render(<Converter lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  const preview = () =>
    screen.getByLabelText<HTMLTextAreaElement>(m.preview).value
  expect(preview()).toContain("<wpt ")
  fireEvent.change(screen.getByLabelText(m.type), {
    target: { value: "track" },
  })
  expect(preview()).toContain("<trkpt ")
  fireEvent.change(screen.getByLabelText(m.name), { target: { value: "-1" } })
  expect(preview()).not.toContain("<name>")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByLabelText(m.preview)).toBeNull()
})
