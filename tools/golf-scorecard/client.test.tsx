import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { initial, restore, scorecard, summarize } from "./core/round"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  sessionStorage.clear()
})
const setup = () => render(<Client lang="en" messages={m} />)
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("compares only played holes with each player's par and separates nines", () => {
  const round = structuredClone(initial)
  round.scores[0] = ["5", "3", "", ""]
  round.scores[1] = ["3", "", "", ""]
  round.pars[1] = 3
  round.scores[10] = ["４", "2", "", ""]
  round.pars[10] = 5
  const result = scorecard(round, "en", m)
  expect(result.totals).toEqual([
    ["3/18", "12", "0"],
    ["2/18", "5", "-4"],
  ])
  expect(result.copy).toContain("Holes 10–18 · — · 4 · 2")
  expect(scorecard({ ...round, holes: 9 }, "en", m).totals[0]).toEqual([
    "2/9",
    "8",
    "+1",
  ])
  round.scores[10]![0] = "100"
  expect(summarize(round).invalid).toBe(true)
  expect(summarize({ ...round, holes: 9 }).invalid).toBe(false)
})
test("limits saved data to a valid card shape", () => {
  for (const invalid of [
    "{",
    "null",
    JSON.stringify({ ...initial, players: 7 }),
    JSON.stringify({ ...initial, names: ["", "", "", "x".repeat(33)] }),
    JSON.stringify({ ...initial, pars: Array(18).fill(0) }),
    JSON.stringify({ ...initial, scores: [] }),
  ])
    expect(restore(invalid)).toBe(initial)
})
test("copies a partial card, handles corrections and restores hidden scores on reload", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const view = setup()
  change("Player 1", "Jo")
  change("Hole 1 · Par", "3")
  change("Hole 1 · Jo", "5")
  change("Hole 18 · Player 2", "2")
  change(m.holes, "9")
  change(m.players, "1")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Jo · 1/9 · 5 · +2")
  )
  expect(writeText).not.toHaveBeenCalledWith(
    expect.stringContaining("Player 2")
  )
  change("Hole 2 · Jo", "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.invalid)
  expect(document.activeElement).toBe(screen.getByLabelText("Hole 2 · Jo"))
  change("Hole 2 · Jo", "")
  click(m.clear)
  expect(screen.getByLabelText("Hole 1 · Jo")).toHaveProperty("value", "")
  click(m.undo)
  expect(screen.getByLabelText("Hole 1 · Jo")).toHaveProperty("value", "5")
  view.unmount()
  setup()
  change(m.holes, "18")
  change(m.players, "2")
  expect(screen.getByLabelText("Hole 18 · Player 2")).toHaveProperty(
    "value",
    "2"
  )
  expect(screen.getByLabelText("Hole 1 · Par")).toHaveProperty("value", "3")
})
test.each(["getItem", "setItem"])(
  "works if session storage %s fails",
  (method) => {
    vi.stubGlobal("sessionStorage", {
      getItem: () => null,
      [method]: () => {
        throw Error()
      },
    })
    setup()
    expect(screen.getByRole("status").textContent).toBe(m.storage)
    change("Hole 1 · Player 1", "3")
    expect(screen.getByText("-1")).toBeTruthy()
  }
)

test("keeps native strokes across languages and isolates mixed-direction clipboard cells", () => {
  const round = structuredClone(initial)
  round.players = 4
  round.scores[0] = ["٥", "४", "๓", "۴"]
  round.names = ["Sam", "Jo", "Ari", "Max"]
  const saved = restore(JSON.stringify(round))
  expect(scorecard(saved, "en", m).players.map((p) => p.total)).toEqual([
    5, 4, 3, 4,
  ])
  saved.names[1] = "يوسف"
  expect(scorecard(saved, "en", m).copy).toContain("\u2066\u2068Sam\u2069")
  const card = scorecard(saved, "ar", m)
  expect(card.copy).toContain("\u2067\u2068Sam\u2069 · ")
  expect(card.copy).toContain("\u2068+" + card.num(1) + "\u2069\u2069")
  saved.names = ["\u200b", "Sam", "Sam", "\u202eJo"]
  expect(scorecard(saved, "en", m).names).toEqual([
    "#1 Player 1",
    "#2 Sam",
    "#3 Sam",
    "#4 Jo",
  ])
})
