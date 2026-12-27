import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { analyze } from "./core/history"
class Reader {
  terminate = vi.fn()
  postMessage = vi.fn()
  onmessage!: (ev: { data: unknown }) => void
  onerror!: () => void
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
function setup() {
  const jobs: Reader[] = []
  vi.stubGlobal(
    "Worker",
    class extends Reader {
      constructor() {
        super()
        jobs.push(this)
      }
    }
  )
  const { container } = render(<Client messages={m} lang="en" />)
  return {
    jobs,
    open: (files: File[]) =>
      fireEvent.change(container.querySelector("input")!, {
        target: { files },
      }),
  }
}
it("loads an example and copies the selected year, then clears", async () => {
  const { jobs } = setup()
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  click(m.example)
  expect(screen.getByText(m.loading)).toBeTruthy()
  const reader = jobs[0]!
  const result = await analyze(reader.postMessage.mock.calls[0]![0])
  act(() => reader.onmessage({ data: result }))
  expect(screen.getByText(m.years)).toBeTruthy()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(expect.stringContaining("26 min"))
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2024" } })
  expect(screen.getByText(m.months)).toBeTruthy()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenLastCalledWith(expect.stringContaining("10 min"))
  click(m.clear)
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.chooseFile })
  )
  expect(screen.queryByText(m.months)).toBeNull()
})
it("cancels prior imports, handles failures and includes short plays", async () => {
  const { jobs, open } = setup()
  const row = {
    endTime: "2024-01-01 01:02",
    artistName: "A",
    trackName: "B",
    msPlayed: 2000,
  }
  const file = new File([JSON.stringify([row, null])], "music.json")
  open([file, file])
  open([file])
  expect(jobs[0]!.terminate).toHaveBeenCalled()
  act(() => jobs[1]!.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  open([file])
  const data = await analyze([file])
  act(() => jobs[2]!.onmessage({ data }))
  expect(screen.getByText(m.skipped + " · 1")).toBeTruthy()
  expect(screen.queryByRole("combobox")).toBeNull()
  expect(screen.getAllByText("2 sec").length).toBeGreaterThan(1)
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]![0]).toMatch(/^2024/)
  expect(copy).toHaveBeenCalledWith(expect.stringContaining(m.skipped + " · 1"))
})

it("keeps the report and selection when replacement fails, resets on success", async () => {
  const { jobs, open } = setup()
  click(m.example)
  const result = await analyze(jobs[0]!.postMessage.mock.calls[0]![0])
  act(() => jobs[0]!.onmessage({ data: result }))
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2024" } })
  open([new File([], "bad.json")])
  act(() => jobs[1]!.onerror())
  expect(screen.getByRole("alert").textContent).toContain("bad.json")
  expect(screen.getByText("example.json")).toBeTruthy()
  expect(screen.getByDisplayValue("2024")).toBeTruthy()
  open([new File([], "example.json")])
  act(() => jobs[2]!.onmessage({ data: result }))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByDisplayValue(m.all)).toBeTruthy()
})
