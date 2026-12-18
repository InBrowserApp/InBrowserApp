import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import NumberLineGenerator from "./client"
import { diagram, initial } from "./core/ticks"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("reduces exact steps across zero and counts gaps", () => {
  expect(diagram({ ...initial, start: "-100" })!.ticks.at(-1)!.value).toBe(
    "−90"
  )
  for (const start of ["－５", "−٥", "-۵", "-५", "-๕", "\u061c-5"])
    expect(diagram({ ...initial, start })!.ticks[0]!.value).toBe("−5")
  const line = diagram({ ...initial, start: "−1", step: "1/4", intervals: 8 })!
  expect(line.ticks.map((t) => t.value)).toEqual([
    "−1",
    "−3/4",
    "−1/2",
    "−1/4",
    "0",
    "1/4",
    "1/2",
    "3/4",
    "1",
  ])
  expect(line.ticks[4]!.x).toBe(550)
  for (const start of ["101", "-101", "", "1e1", "3.5"])
    expect(diagram({ ...initial, start })).toBeNull()
  for (const intervals of [12, 20]) {
    expect(diagram({ ...initial, intervals })!.size).toBe(
      intervals === 20 ? 18 : 24
    )
    const d = diagram({
      ...initial,
      start: "-100",
      intervals,
      step: "1/10",
      labels: "ends",
    })!
    expect(d.text.map((t) => t.label)).toEqual(
      intervals === 20 ? ["−100", "−98"] : ["−100", "−494", "5"]
    )
  }
})
test("resets invalid input and exports selected labels", async () => {
  render(<NumberLineGenerator messages={m} title="Number line" />)
  click(m.negative)
  expect(screen.getByText("−5")).toBeTruthy()
  select(m.start, "-")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByText(m.pdf).closest("button")!.disabled).toBe(true)
  click(m.quarters)
  select(m.step, "1/3")
  select(m.intervals, "6")
  select(m.labels, "ends")
  expect(screen.getByRole("img").textContent).toBe("02")
  click(m.svg)
  const endpoints = await vi.mocked(downloadBlob).mock.calls[0]![0].text()
  expect(endpoints).toContain("0 … 2")
  expect(endpoints).not.toContain("1/3")
  select(m.labels, "none")
  expect(screen.getByRole("img").textContent).toBe("")
  click(m.svg)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "number-line.svg")
  const blank = await vi.mocked(downloadBlob).mock.calls[1]![0].text()
  expect(blank).toContain(m.none)
  expect(blank).not.toContain("0 … 2")
  expect(blank).not.toContain("1/3")
  click(m.reset)
  expect(screen.getByRole("img").textContent).toBe("012345678910")
})
test("downloads both page sizes and recovers from a failed export", async () => {
  render(<NumberLineGenerator messages={m} title="Number line" />)
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw new Error("unavailable")
  })
  click(m.pdf)
  expect(screen.getByText(m.preparing)).toBeTruthy()
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  select(m.paper, "Letter")
  expect(screen.queryByRole("alert")).toBeNull()
  select(m.copies, "8")
  click(m.quarters)
  click(m.pdf)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "number-lines-Letter.pdf"
    )
  )
  expect(screen.queryByRole("alert")).toBeNull()
})
