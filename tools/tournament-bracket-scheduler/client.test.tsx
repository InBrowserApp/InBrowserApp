import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import TournamentBracketScheduler from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function button(name: string) {
  return screen.getByRole("button", { name })
}

test("explores the example bracket, its final fixture, and the complete CSV", async () => {
  render(<TournamentBracketScheduler messages={m} lang="en" />)
  const bracket = screen.getByRole("region", { name: m.bracket })
  expect(within(bracket).getAllByText(m.bye)).toHaveLength(2)
  expect(within(bracket).getByRole("heading", { name: m.final })).toBeTruthy()
  fireEvent.click(button(m.schedule))
  const schedule = screen.getByRole("region", { name: m.schedule })
  fireEvent.change(screen.getByLabelText(m.roundPicker), {
    target: { value: "2" },
  })
  expect(within(schedule).getByText("Winner of match 4")).toBeTruthy()
  expect(within(schedule).getByText("+1:10")).toBeTruthy()
  fireEvent.click(button(m.exportCsv))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("tournament-schedule.csv")
  const records = readCsvRows(await blob.text())
  expect(records).toHaveLength(6)
  expect(records.at(-1)).toEqual([
    "3",
    "5",
    "Winner of match 3",
    "Winner of match 4",
    "1",
    "70",
    "30",
  ])
  fireEvent.click(button(m.bracket))
  expect(screen.getByRole("region", { name: m.bracket })).toBeTruthy()
})

test("recovers from a short list and generates a dated round robin", () => {
  render(<TournamentBracketScheduler messages={m} lang="en" />)
  const names = screen.getByLabelText<HTMLTextAreaElement>(m.entrants)
  fireEvent.change(names, { target: { value: "North" } })
  fireEvent.click(button(m.generate))
  expect(screen.getByRole("alert").textContent).toBe(m.entrantLimit)
  expect(document.activeElement).toBe(names)
  expect(screen.getByRole("region", { name: m.bracket })).toBeTruthy()
  fireEvent.change(names, { target: { value: "North\nEast\nWest" } })
  fireEvent.click(screen.getByRole("radio", { name: m.roundRobin }))
  fireEvent.change(screen.getByLabelText(m.startDate), {
    target: { value: "2026-12-02T23:45" },
  })
  fireEvent.click(button(m.generate))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(document.activeElement).toBe(
    screen.getByRole("heading", { name: m.results })
  )
  const schedule = screen.getByRole("region", { name: m.schedule })
  expect(within(schedule).getByText(/has a bye this round/).textContent).toBe(
    "North has a bye this round."
  )
  expect(within(schedule).getByText(/Dec 2/)).toBeTruthy()
  expect(within(schedule).getByText(/Dec 3/)).toBeTruthy()
  fireEvent.click(button(m.loadExample))
  expect(names.value).toBe("Team 1\nTeam 2\nTeam 3\nTeam 4\nTeam 5\nTeam 6")
  expect(screen.getByRole("region", { name: m.bracket })).toBeTruthy()
})

test("applies valid draft edits directly from the download action", async () => {
  render(<TournamentBracketScheduler messages={m} lang="en" />)
  const names = screen.getByLabelText<HTMLTextAreaElement>(m.entrants)
  fireEvent.change(names, { target: { value: "East" } })
  expect(screen.getByRole("status").textContent).toBe(m.pending)
  fireEvent.click(button(m.exportCsv))
  expect(screen.getByRole("alert").textContent).toBe(m.entrantLimit)
  expect(downloadBlob).not.toHaveBeenCalled()

  fireEvent.change(names, { target: { value: "East\nWest" } })
  fireEvent.click(button(m.exportCsv))
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.getByRole("region", { name: m.bracket }).textContent).toContain(
    "East"
  )
  const [blob] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(readCsvRows(await blob.text())[1]).toEqual([
    "1",
    "1",
    "East",
    "West",
    "1",
    "0",
    "30",
  ])
})
