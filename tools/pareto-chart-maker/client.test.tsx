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
test("renders a cumulative series, escapes XML and recovers after an export failure", async () => {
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
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(5)
  expect(
    screen.getByRole("img").querySelector("text")?.getAttribute("textLength")
  ).toBeTruthy()
  expect(screen.getAllByRole("row")).toHaveLength(5)
  expect(screen.getByRole("cell", { name: "80%" })).toBeTruthy()
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  change(m.title, "Annual report")
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "pareto-chart.png")
  )
  expect(revoke).toHaveBeenCalledTimes(2)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  change(m.data, "Category:1\nZ:1\nB:2\nA:1\nE:1\nD:0")
  expect(screen.getByRole("img").getAttribute("aria-label")).toBe(m.chart)
  expect(screen.getAllByRole("row")).toHaveLength(7)
  expect(screen.getByRole("img").getAttribute("width")).toBe("748")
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
  change(m.data, "A:0")
  expect(screen.getByRole("alert").textContent).toBe(m.zero)
  change(m.data, "A very long title in a label:100")
  expect(screen.getByRole("img").getAttribute("height")).toBe("416")
  change(m.title, "列\u000b車🚆")
  change(m.data, "<script>&\uffffX:999999999999.9999\nZero:0")
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(3)
  click(m.svg)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("pareto-chart.svg")
  const xml = await file.text()
  expect(xml).toContain("&lt;script&gt;&amp; X")
  expect(xml).toContain("列 車🚆")
  expect(xml).toContain("\nZero")
})
