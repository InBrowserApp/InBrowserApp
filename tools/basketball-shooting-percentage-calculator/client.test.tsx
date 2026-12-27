import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, example, type Input } from "./shooting"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const line = (data: Input) => calculate(data, "en")

test("splits a box score into twos, threes and free throws", () => {
  expect(line(example).result).toEqual({
    points: 24,
    effective: "55.9%",
    trueShooting: "61.1%",
    fg: { made: 8, attempted: 17, percent: "47.1%" },
    two: { made: 5, attempted: 10, percent: "50%" },
    three: { made: 3, attempted: 7, percent: "42.9%" },
    ft: { made: 5, attempted: 6, percent: "83.3%" },
  })
})
test("distinguishes no attempts from missed shots and allows over 100%", () => {
  expect(
    line({
      "fg-made": "１",
      "fg-attempted": "1",
      "three-made": "1",
      "three-attempted": "1",
    }).result
  ).toMatchObject({
    points: 3,
    effective: "150%",
    trueShooting: "150%",
    two: { percent: "—" },
  })
  expect(line({ "ft-made": "0", "ft-attempted": "2" }).result).toMatchObject({
    points: 0,
    effective: "—",
    trueShooting: "0%",
  })
  expect(
    line({ "ft-made": "1", "ft-attempted": "1" }).result?.trueShooting
  ).toBe("113.6%")
  expect(
    line({ "fg-made": "0", "fg-attempted": "0" }).result?.trueShooting
  ).toBe("—")
})
test("rejects incomplete, noninteger and inconsistent lines", () => {
  expect(line({ "fg-made": "9".repeat(100000) }).error).toBe("invalid")
  expect(
    calculate({ "fg-made": "٣", "fg-attempted": "٤" }, "ar").result?.points
  ).toBe(6)
  expect(line({ "fg-made": "1" }).error).toBe("partial")
  expect(line({ "fg-attempted": "1.0" }).error).toBe("invalid")
  expect(line({ ...example, "ft-made": "7" }).error).toBe("excess")
  expect(line({ ...example, "fg-made": "2" }).error).toBe("subset")
  expect(line({ ...example, "three-attempted": "18" }).error).toBe("subset")
  expect(line({ ...example, "fg-made": "14" }).error).toBe("misses")
})
test("clears stale statistics and links invalid inputs to the error", () => {
  vi.stubGlobal("requestAnimationFrame", (fn: () => void) => fn())
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("55.9%")
  const made = screen.getByRole("textbox", { name: "Field goals · Made" })
  fireEvent.change(made, { target: { value: "20" } })
  expect(made.getAttribute("aria-describedby")).toBe(
    screen.getByText(m.excess).id
  )
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(made)
  fireEvent.change(made, { target: { value: "0" } })
  fireEvent.change(
    screen.getByRole("textbox", { name: "Field goals · Attempts" }),
    { target: { value: "1" } }
  )
  screen.getByText(m.undefined)
})
