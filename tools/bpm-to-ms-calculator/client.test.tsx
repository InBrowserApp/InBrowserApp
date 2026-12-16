import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { timings } from "./core/timing"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("derives all durations from the tempo before rounding", () => {
  expect(timings("120.0000000000000000001", "en")?.[6]?.times[1]).toBe("46.87")
  expect(timings("1".repeat(65), "en")).toBeNull()
  const rows = timings("120", "en")!
  expect(rows).toHaveLength(7)
  expect(rows[0]?.times).toEqual(["2000", "3000", "1333.33"])
  expect(rows[2]?.times).toEqual(["500", "750", "333.33"])
  expect(rows[3]?.times).toEqual(["250", "375", "166.67"])
  expect(rows[6]?.times).toEqual(["31.25", "46.88", "20.83"])
  expect(timings("125,5", "de")?.[2]?.times[0]).toBe("478.09")
  expect(timings("١٢٠", "ar")).toEqual(rows)
  expect(timings("1", "en")?.[0]?.times[1]).toBe("360000")
  expect(timings("999", "en")?.[6]?.times[2]).toBe("2.5")
})

test("clears stale values for empty or invalid tempos and recovers", () => {
  render(<Calculator lang="en" messages={m} />)
  expect(screen.getByRole("status", { name: m.beat }).textContent).toContain(
    "500"
  )
  const change = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.tempo), { target: { value } })
  change("")
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.queryByRole("alert")).toBeNull()
  for (const input of ["0", "-1", "999.1", "abc", "1,200"]) {
    change(input)
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
    expect(screen.queryByRole("table")).toBeNull()
  }
  change("100")
  expect(
    screen.getByRole("button", { name: "Copy 1/4 Straight 600 ms" })
  ).toBeTruthy()
})

test("copies a unitless decimal, handles clipboard failure and resets feedback", async () => {
  const writeText = vi
    .fn()
    .mockResolvedValueOnce(undefined)
    .mockRejectedValueOnce(new Error("denied"))
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="de" messages={m} />)
  const button = screen.getByRole("button", {
    name: "Copy 1/8 Triplet 166,67 ms",
  })
  fireEvent.click(button)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("166.67")
  fireEvent.click(button)
  expect(await screen.findByText(m.failed)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.tempo), { target: { value: "144" } })
  expect(screen.getByText(m.hint)).toBeTruthy()
})
