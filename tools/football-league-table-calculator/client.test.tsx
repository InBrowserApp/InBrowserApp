import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import { readCsvRows } from "@workspace/record-csv"
import { csv, standings } from "./core/table"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

test("breaks ties by goals scored and shares positions only after all criteria", () => {
  const { rows, done } = standings(
    6,
    { "0-1": ["0", "0"], "2-3": ["２", "２"], "4-5": ["٠", "١"] },
    "ar"
  )
  expect(done).toBe(3)
  expect(rows.map((r) => [r.index, r.rank])).toEqual([
    [5, 1],
    [2, 2],
    [3, 2],
    [0, 4],
    [1, 4],
    [4, 6],
  ])
  expect(rows[0]).toMatchObject({
    played: 1,
    wins: 1,
    gf: 1,
    ga: 0,
    gd: 1,
    points: 3,
  })
  expect(rows.at(-1)).toMatchObject({ losses: 1, gd: -1, points: 0 })
})

test("excludes invalid, incomplete and blank fixtures", () => {
  const { matches, done } = standings(
    4,
    {
      "0-1": ["-1", "0"],
      "0-2": ["1", "2.2"],
      "0-3": ["100", "0"],
      "1-2": ["", "0"],
      "1-3": ["3", ""],
    },
    "en"
  )
  expect(done).toBe(0)
  expect(matches.map((x) => x.issue)).toEqual([
    "invalid",
    "invalid",
    "invalid",
    "partial",
    "partial",
    undefined,
  ])
})
const button = (name: string) => screen.getByRole("button", { name })
const change = (node: HTMLElement, value: string) =>
  fireEvent.change(node, { target: { value } })

test("retains hidden results across size changes, clears only visible scores and undoes the clear", () => {
  render(<Client lang="en" messages={m} />)
  const size = screen.getByRole("combobox")
  const progress = () => screen.getByRole("status").textContent
  fireEvent.click(button(m.example))
  expect(progress()).toBe("4 of 6 matches played")
  change(size, "3")
  expect(progress()).toBe("2 of 3 matches played")
  expect(screen.getByText(m.resize)).toBeTruthy()
  fireEvent.click(button(m.clear))
  expect(progress()).toBe("0 of 3 matches played")
  fireEvent.click(button(m.undo))
  change(size, "4")
  expect(progress()).toBe("4 of 6 matches played")
  expect(screen.queryByText(m.resize)).toBeNull()
  change(size, "12")
  expect(progress()).toBe("4 of 66 matches played")
  expect(screen.getAllByRole("link")).toHaveLength(3)
})

test("requires complete results and distinct names for export and protects CSV cells", async () => {
  render(<Client lang="en" messages={m} />)
  const score = (a: number, b: number) =>
    screen.getByLabelText("Goals for Team " + a + " against Team " + b)
  change(score(1, 2), "3")
  expect(score(2, 1).getAttribute("aria-invalid")).toBe("true")
  expect(score(1, 2).getAttribute("aria-invalid")).toBe("false")
  expect(screen.getByText(m.partial)).toBeTruthy()
  expect(button(m.download)).toHaveProperty("disabled", true)
  change(score(2, 1), "x")
  expect(score(2, 1).getAttribute("aria-invalid")).toBe("true")
  expect(score(1, 2).getAttribute("aria-invalid")).toBe("false")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  change(score(2, 1), "1")
  change(screen.getByLabelText("Team 1"), " team 2 ")
  expect(screen.getByRole("alert").textContent).toBe(m.duplicate)
  expect(button(m.download)).toHaveProperty("disabled", true)
  change(screen.getByLabelText("Team 1"), "=1+1")
  fireEvent.click(button(m.download))
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("standings.csv")
  expect(await file.text()).toContain('1,"\'=1+1",1,1,0,0,3,1,2,3')
})

test("avoids phantom scores and invisible team names", () => {
  render(<Client lang="en" messages={m} />)
  change(screen.getByLabelText("Team 1"), "\u200b")
  const score = screen.getByLabelText("Goals for Team 1 against Team 4")
  change(score, "1")
  change(score, "")
  change(screen.getByRole("combobox"), "3")
  expect(screen.queryByText(m.resize)).toBeNull()
  change(screen.getByLabelText("Team 1"), "United")
  change(screen.getByLabelText("Team 2"), "United\u200b")
  expect(screen.getByRole("alert").textContent).toBe(m.duplicate)
})

test("protects team names under alternate CSV delimiters", () => {
  const { rows } = standings(2, { "0-1": ["1", "0"] }, "en")
  const text = csv(rows, ["City;=1+1;FC", "\u200b＝1+2"], m)
  expect(readCsvRows(text, [","])[1]![1]).toBe("City;'=1+1;FC")
  expect(text.split(";")[1]).toBe("'=1+1")
  expect(readCsvRows(text, [","])[2]![1]).toBe("'\u200b＝1+2")
})
