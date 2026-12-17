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
import { analyze } from "./core/bars"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})
test("aligns signed decimal bars and preserves ties when sorting", () => {
  const data = "Train：-0,1\n\nBike\t0,3\nWalk:0\nCar:-0,1"
  expect(analyze(data, "de", "descending")).toMatchObject({
    kind: "valid",
    zero: 0.25,
    rows: [
      { label: "Bike", ratio: expect.closeTo(0.75) },
      { label: "Walk", ratio: 0 },
      { label: "Train", ratio: -0.25, amount: "-0,1" },
      { label: "Car", ratio: -0.25 },
    ],
  })
  expect(analyze("A:3\nB:1", "en", "ascending")).toMatchObject({
    zero: 0,
    rows: [{ label: "B" }, { ratio: 1 }],
  })
  expect(analyze("B:-3", "en")).toMatchObject({
    zero: 1,
    rows: [{ ratio: -1 }],
  })
  expect(analyze("B:-0", "en")).toMatchObject({
    rows: [{ ratio: 0, amount: "0" }],
  })
})
test("bounds rows, label sizes and numeric precision and rejects missing cells", () => {
  for (const data of [
    "no separator",
    "x:",
    "x:2:4",
    ":3",
    "x:12345678901",
    "x:0.00001",
    "x:1e5",
    "x:1,000",
  ])
    expect(analyze("A:2\n" + data, "en")).toEqual({
      kind: "invalid",
      line: 2,
    })
  for (const data of [
    "x".repeat(5001),
    "x".repeat(31) + ":1",
    "x:1\n".repeat(21),
  ])
    expect(analyze(data, "en").kind).toBe("limit")
})
test("sorts bars, escapes XML and recovers after an export failure", async () => {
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
  expect(screen.getByRole("img").querySelectorAll("line")).toHaveLength(5)
  expect(
    screen.getByRole("img").querySelector("text")?.getAttribute("textLength")
  ).toBeTruthy()
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  click(m.descending)
  expect(screen.getByRole("img").querySelector("desc")?.textContent).toContain(
    "Books · 24\nClothing · 16"
  )
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "bar-chart.png")
  )
  expect(revoke).toHaveBeenCalledTimes(2)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  change(m.title, "X".repeat(46))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(screen.getByLabelText(m.title).getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  change(m.title, "")
  change(m.data, "a:1\n".repeat(21))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  change(m.data, "A:wrong")
  expect(screen.getByLabelText(m.data).getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{line}", "1")
  )
  change(m.data, "A:0")
  expect(
    screen
      .getByRole("img")
      .querySelector("g rect:nth-of-type(2)")
      ?.getAttribute("width")
  ).toBe("0")
  change(m.data, "A very long title in a label:100")
  expect(screen.getByRole("img").getAttribute("height")).toBe("96")
  change(m.title, "列\u000b車🚆")
  change(m.data, "<script>&\uffffX:9999999999.9999\nZero:0")
  click(m.original)
  expect(screen.getByRole("img").querySelectorAll("line")).toHaveLength(2)
  click(m.svg)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("bar-chart.svg")
  const xml = await file.text()
  expect(xml).toContain("&lt;script&gt;&amp; X")
  expect(xml).toContain("列 車🚆")
  expect(xml).toContain("\nZero")
})
