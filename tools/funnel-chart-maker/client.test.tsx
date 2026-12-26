import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Maker from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})
test("renders stages, ranks drop-offs, escapes XML and recovers after an export failure", async () => {
  const prototype = Object.getPrototypeOf(
    document.createElementNS("http://www.w3.org/2000/svg", "text")
  )
  vi.spyOn(prototype, "getComputedTextLength")
    .mockReturnValueOnce(900)
    .mockReturnValue(30)
  const create = vi.fn(() => "blob:local")
  const revoke = vi.fn()
  vi.stubGlobal("URL", { createObjectURL: create, revokeObjectURL: revoke })
  vi.stubGlobal(
    "Image",
    class {
      naturalWidth = 540
      naturalHeight = 558
      decode = async () => {}
    }
  )
  const drawImage = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  const blob = new Blob(["test"])
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob")
    .mockImplementationOnce((cb) => cb(null))
    .mockImplementation((cb) => cb(blob))
  render(<Maker lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByRole("img").querySelectorAll("path")).toHaveLength(3)
  expect(
    screen.getByRole("img").querySelector("text")?.getAttribute("textLength")
  ).toBeTruthy()
  expect(screen.getAllByRole("row")).toHaveLength(5)
  expect(screen.getByText(m.byRate)).toBeTruthy()
  expect(screen.getByRole("cell", { name: "4,000" }).className).toContain(
    "font-semibold"
  )
  expect(
    screen.getAllByRole("cell", { name: "60%" }).at(-1)!.className
  ).toContain("font-semibold")
  click(m.zoomIn)
  expect(screen.getByRole("img").parentElement?.style.minWidth).toContain(
    "828px"
  )
  click(m.zoomOut)
  expect(screen.getByRole("img").parentElement?.style.minWidth).toBe("")
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  change(m.title, "Annual report")
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "funnel-chart.png")
  )
  expect(revoke).toHaveBeenCalledTimes(2)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByLabelText(m.title).getAttribute("value")).toBe(
    m.sampleTitle
  )
  change(m.data, "A:10\nB:10")
  expect(screen.queryByText(m.byCount)).toBeNull()
  expect(screen.getByRole("img").getAttribute("aria-label")).toBe(m.chart)
  change(m.data, "A:0")
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{line}", "1")
  )
  change(m.data, "A:10\nB:11")
  expect(screen.getByRole("alert").textContent).toBe(
    m.increase.replace("{line}", "2")
  )
  change(m.title, "X".repeat(46))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(screen.getByLabelText(m.title).getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  change(m.title, "")
  change(m.data, "A:wrong")
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{line}", "1")
  )
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.queryByRole("button", { name: m.svg })).toBeNull()
  change(m.data, "x".repeat(31) + ":2")
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  change(m.data, "A:10000\nB:30\nC:3\nD:0")
  const widths = Array.from(
    screen.getByRole("img").querySelectorAll("g rect"),
    (node) => Number(node.getAttribute("width"))
  )
  expect(widths).toEqual([344, 1.032, 1, 0])
  expect(
    screen.getByRole("img").querySelectorAll("path")[2]?.getAttribute("d")
  ).toContain("M379.5 ")
  change(m.title, "列\u000b車🚆")
  change(m.data, "<script>&\uffffX:999999999999\nSmall:1\nZero:0")

  click(m.svg)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("funnel-chart.svg")
  const xml = await file.text()
  expect(xml).toContain("&lt;script&gt;&amp; X")
  expect(xml).toContain("列 車🚆")
  expect(xml).toContain("\nZero")
})
