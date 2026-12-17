import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import * as chartExport from "@workspace/ui/lib/chart-export"
import Maker from "./client"
import { compare } from "./core/venn"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})
const list = (items: string, name = "") => ({ items, name })
test("deduplicates each set and separates pairwise and triple intersections", () => {
  const data = [
    list("  Abc \r\nx\nx\r xy\nabc\n"),
    list("x\nxy\nB\nZ"),
    list(" abc\nx\nZ\nC"),
  ]
  expect(compare(data)).toEqual({
    total: 7,
    regions: [[], ["Abc"], ["B"], ["xy"], ["C"], ["abc"], ["Z"], ["x"]],
  })
  expect(compare(data.slice(0, 2)).regions?.[3]).toEqual(["x", "xy"])
  expect(compare([list("x"), list(" \n")]).error).toBe("empty")
  expect(compare([list("x".repeat(100001)), list("x")]).error).toBe("limit")
  expect(compare([list("x", "文".repeat(19)), list("x")]).error).toBe("limit")
})

test("keeps hidden set C and excludes list members from XML exports", async () => {
  const proto = Object.getPrototypeOf(
    document.createElementNS("http://www.w3.org/2000/svg", "text")
  )
  vi.spyOn(proto, "getComputedTextLength")
    .mockReturnValueOnce(300)
    .mockReturnValue(24)
  render(<Maker messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByDisplayValue("4")).toBeTruthy()
  edit(m.region, "3")
  expect(screen.getByDisplayValue("3")).toBeTruthy()
  const third = screen.getByRole("checkbox")
  fireEvent.click(third)
  expect(screen.getByDisplayValue("3 4")).toBeTruthy()
  edit(m.name.replace("{set}", "A"), "<part>&")
  edit(m.items.replace("{set}", "A"), "private ID")
  expect(screen.getByText(m.none)).toBeTruthy()
  click(m.svg)
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("venn-diagram.svg")
  const xml = await blob.text()
  expect(xml).toContain("&lt;part&gt;&amp;")
  expect(xml).not.toContain("private ID")
  fireEvent.click(third)
  expect(screen.getByDisplayValue("2 4 6 8")).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  edit(m.name.replace("{set}", "B"), "z".repeat(19))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  edit(m.name.replace("{set}", "B"), "")
  vi.spyOn(URL, "createObjectURL").mockImplementation(() => {
    throw Error("unavailable")
  })
  click(m.png)
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(m.failed)
  )
})

test("resets only active lists and downloads a PNG of large counts", async () => {
  const png = new Blob(["image"])
  vi.spyOn(chartExport, "chartPng").mockResolvedValue(png)
  render(<Maker messages={m} lang="en" />)
  const third = screen.getByRole("checkbox")
  const setC = m.items.replace("{set}", "C")
  fireEvent.change(screen.getByLabelText(setC), { target: { value: "keep" } })
  fireEvent.click(third)
  for (const name of [m.clear, m.example]) {
    fireEvent.click(screen.getByRole("button", { name }))
    fireEvent.click(third)
    expect(screen.getByDisplayValue("keep")).toBeTruthy()
    fireEvent.click(third)
  }
  fireEvent.change(screen.getByLabelText(m.items.replace("{set}", "A")), {
    target: {
      value: Array.from({ length: 1000 }, (_, i) => "id" + i).join("\n"),
    },
  })
  expect(screen.getByText("1000")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.png }))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(png, "venn-diagram.png")
  )
})
