import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Maker from "./client"
import m from "./messages/en.json"
import { analyze } from "./core/radar"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
test("reads decimal commas, quoted labels and spreadsheet separators", () => {
  for (const sep of [";", "\t"])
    expect(
      analyze("Skill;A, B\na;2,5\nb;0,0\nc;5,0".replaceAll(";", sep), "de", 5)
    ).toMatchObject({
      ticks: ["1", "2", "3", "4", "5"],
      series: [
        {
          name: "A, B",
          points: [{ ratio: 0.5, text: "2,5" }, { ratio: 0 }, { ratio: 1 }],
        },
      ],
    })
  expect(analyze('a,b\n"c,d",45.1256\ne,10\nf,100', "en", 100)).toMatchObject({
    labels: ["c,d", "e", "f"],
    series: [{ points: [{ text: "45.1256" }, { ratio: 0.1 }, { ratio: 1 }] }],
  })
})
test.each(["en", "zh-CN", "fr", "ar"])(
  "accepts decimal commas and dots in %s",
  (lang) => {
    expect(analyze("Skill;A\na;2,5\nb;2.5\nc;5", lang, 5)).toMatchObject({
      series: [{ points: [{ ratio: 0.5 }, { ratio: 0.5 }, { ratio: 1 }] }],
    })
  }
)
test("rejects malformed CSV, duplicate labels and out-of-range or missing scores", () => {
  const parse = (s: string) => analyze(s, "en", 10)
  for (const header of ["a", ",b", "a,,b", "a,b,b", "a,b,c,d,e"])
    expect(parse(header + "\nx,0\ny,0\nz,0").kind).toBe("header")
  for (const row of [
    "x,3",
    "y,",
    "y,3,4",
    ",1",
    "y,-1",
    "y,11",
    "y,0.00001",
    "y,bad",
  ])
    expect(parse("a,b\nx,0\n" + row + "\nz,1")).toEqual({
      kind: "invalid",
      row: 3,
    })
  for (const s of [
    "x".repeat(12001),
    "a,b\nx,0",
    "a,b\n" + "x,0\n".repeat(11),
    "x".repeat(21) + ",b\nx,1\ny,2\nz,3",
    "a,b\nx,1\ny,2\n" + "z".repeat(21) + ",1",
  ])
    expect(parse(s).kind).toBe("limit")
  expect(parse('a,b\nx,"1').kind).toBe("format")
  expect(parse(" ").kind).toBe("empty")
})
test("rescales points, clears and restores the example and exports escaped text", async () => {
  const prototype = Object.getPrototypeOf(
    document.createElementNS("http://www.w3.org/2000/svg", "text")
  )
  vi.spyOn(prototype, "getComputedTextLength").mockReturnValue(30)
  render(<Maker lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  fireEvent.click(screen.getByLabelText("5"))
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{row}", "2").replace("{max}", "5")
  )
  expect(screen.queryByRole("img")).toBeNull()
  click(m.clear)
  expect(screen.getByPlaceholderText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByRole("img").querySelectorAll("title")).toHaveLength(10)
  change(m.data, "Axis,A\nx,1\ny,2\nz,3")
  expect(screen.getByRole("img").getAttribute("aria-label")).toBe(m.chart)
  change(m.title, "Custom")
  click(m.clear)
  click(m.example)
  expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Custom")
  change(m.title, "x".repeat(46))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  change(m.title, "<script>&")
  change(m.data, "Axis,A\nN,10\nE,5\nS,0\nW,10")
  const coords = screen
    .getByRole("img")
    .querySelector("polygon[fill]")!
    .getAttribute("points")!
    .split(/[ ,]/)
    .map(Number)
  ;[0, -205, 102.5, 0, 0, 0, -205, 0].forEach((v, i) =>
    expect(coords[i]).toBeCloseTo(v)
  )
  click(m.svg)
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("radar-chart.svg")
  expect(await file.text()).toContain("&lt;script&gt;&amp;")
})
