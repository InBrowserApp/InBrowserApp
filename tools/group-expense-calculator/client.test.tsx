import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { cents, settle, participant, instruction } from "./core/settle"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("reads local decimals without silently rounding", () => {
  expect(cents("1,25", "fr")).toBe(125)
  expect(cents("9999999999.99", "en")).toBe(999999999999)
  expect(cents(" ", "en")).toBeNull()
  for (const s of [
    "1e3",
    "1,200",
    "-1",
    "1.005",
    "10000000000",
    "1".repeat(33),
  ])
    expect(cents(s, "en")).toBe("invalid")
})
it("assigns leftover cents in entry order and settles partial balances", () => {
  expect(settle([10000, 0, 0])).toEqual({
    total: 10000,
    shares: [3334, 3333, 3333],
    transfers: [
      { from: 1, to: 0, amount: 3333 },
      { from: 2, to: 0, amount: 3333 },
    ],
  })
  expect(settle([4000, 3000, 2000, 0]).transfers).toEqual([
    { from: 3, to: 0, amount: 1750 },
    { from: 3, to: 1, amount: 500 },
    { from: 2, to: 1, amount: 250 },
  ])
  expect(settle([8, 8]).transfers).toEqual([])
})
it("keeps names literal and isolates mixed-direction text", () => {
  expect(participant("J  Lee\u200b", "A")).toBe("J Lee")
  expect(participant(" \u202eJose\u0301 ", "A")).toBe("José")
  expect(instruction(m.transfer, "{to}", "$&", "1")).toBe(
    "\u2068{to}\u2069 pays \u2068$&\u2069 \u20681\u2069"
  )
})
function change(i: number, value: string) {
  fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
}
function button(name: string) {
  return screen.getByRole("button", { name })
}
it("updates and copies transfers and hides stale results while editing", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(button(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      "Total spent 165.00\n\u2068Kim\u2069 pays \u2068Alex\u2069 \u206855.00\u2069\n\u2068Sam\u2069 pays \u2068Alex\u2069 \u206810.00\u2069"
    )
  )
  fireEvent.click(button(m.add))
  screen.getByText(m.missing)
  expect(screen.queryByRole("list")).toBeNull()
  change(6, " Alex ")
  screen.getByText(m.duplicate)
  change(7, "-5")
  screen.getByRole("textbox", {
    name: "Person 4 · Name",
    description: m.duplicate,
  })
  screen.getByRole("textbox", {
    name: "Person 4 · Amount paid",
    description: m.amountError,
  })
  change(6, "")
  screen.getByText(m.amountError)
  change(7, "0")
  screen.getByText("Person 4")
  fireEvent.click(button("Remove person 4"))
  fireEvent.click(button("Remove person 3"))
  expect(button("Remove person 2").hasAttribute("disabled")).toBe(true)
  change(1, "45")
  screen.getByText(m.settled)
  fireEvent.click(button(m.clear))
  screen.getByText(m.missing)
  fireEvent.click(button(m.example))
  expect(screen.getAllByRole("listitem")).toHaveLength(2)
})
