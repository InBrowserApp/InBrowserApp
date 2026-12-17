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
import { analyze } from "./core/pie"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})
test("keeps exact totals, zeros and repeated labels and handles very small shares", () => {
  expect(analyze("Train：0,1\n\nTrain\t0,3\nWalk:0", "", "de")).toMatchObject({
    kind: "valid",
    total: "0,4",
    rows: [
      { ratio: 0.25, start: 0 },
      { ratio: 0.75, start: 0.25 },
      { ratio: 0, start: 1 },
    ],
  })
  expect(analyze("A:999999999999.9999\nB:0.0001", "", "en")).toMatchObject({
    total: "1000000000000",
    rows: [{ share: ">99.9%" }, { share: "<0.1%" }],
  })
})
test("bounds rows, label sizes and numeric precision and rejects missing cells", () => {
  for (const data of [
    "no separator",
    "x:",
    "x:2:4",
    ":3",
    "x:-1",
    "x:0.00001",
    "x:1e5",
    "x:1,000",
  ])
    expect(analyze("A:2\n" + data, "", "en")).toEqual({
      kind: "invalid",
      line: 2,
    })
  for (const data of [
    "x".repeat(5001),
    "x".repeat(31) + ":1",
    "x:1\n".repeat(11),
  ])
    expect(analyze(data, "", "en").kind).toBe("limit")
  expect(analyze("x:0", "", "en").kind).toBe("zero")
})
test("toggles doughnut, escapes XML and recovers after an export failure", async () => {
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
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(4)
  expect(
    screen.getByRole("img").querySelector("text")?.getAttribute("textLength")
  ).toBeTruthy()
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  click(m.donut)
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "doughnut-chart.png")
  )
  expect(revoke).toHaveBeenCalledTimes(2)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  change(m.title, "X".repeat(46))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  change(m.title, "")
  change(m.data, "A:wrong")
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{line}", "1")
  )
  change(m.data, "A:0")
  expect(screen.getByRole("alert").textContent).toBe(m.zero)
  change(m.data, "A very long title in a label:100")
  expect(screen.getByRole("img").getAttribute("height")).toBe("434")
  change(m.title, "列\u000b車🚆")
  change(m.data, "<script>&\uffffX:999999999999.9999\nZero:0")
  click(m.pie)
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(1)
  click(m.svg)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("pie-chart.svg")
  const xml = await file.text()
  expect(xml).toContain("&lt;script&gt;&amp; X")
  expect(xml).toContain("列 車🚆")
  expect(xml).toContain("\nZero")
})
