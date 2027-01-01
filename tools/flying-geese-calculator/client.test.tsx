import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate } from "./cutting"
import m from "./messages/en.json"

afterEach(() => {
  vi.restoreAllMocks()
  cleanup()
})

test("adds seams to both dimensions and rounds up matching sets of four", () => {
  const plan = (finished: string, needed: string) =>
    calculate({ finished, needed }, "de").result
  expect(plan("3", "17")).toEqual({
    height: 24,
    width: 48,
    needed: 17,
    trimHeight: 28,
    trimWidth: 52,
    large: 58,
    small: 31,
    batches: 5,
  })
  expect(plan("2-½”", "4")).toEqual(plan("2,5", "4"))
  expect(
    calculate({ finished: "٢\u200f ١/٢", needed: "٤" }, "ar").result?.height
  ).toBe(20)
  expect(plan("2--½", "4")).toBeUndefined()
  expect(plan("2,125", "8")).toEqual(plan("2⅛", "8"))
  expect(plan("2 1/8", "8")).toMatchObject({
    trimHeight: 21,
    trimWidth: 38,
    large: 44,
    small: 24,
    batches: 2,
  })
  expect(plan("½", "1")).toMatchObject({
    trimHeight: 8,
    trimWidth: 12,
    batches: 1,
  })
  expect(plan("60", "9999")).toMatchObject({ width: 960, batches: 2500 })
})

test("copies counts and cuts for the selected method and hides stale results", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByText("3½″ × 6½″")).toBeTruthy()
  click(m.copy + " · " + m.one)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("17 × (3½″ × 6½″)")
  expect(write.mock.calls[0]![0]).toContain("34 × 3½″")
  click(m.copy + " · " + m.four)
  expect(
    await within(
      screen.getByRole("button", { name: m.copy + " · " + m.four })
    ).findByText(m.copied)
  ).toBeTruthy()
  for (const line of ["5 × 7¼″", "20 × 3⅞″", m.spare + "  3"])
    expect(write.mock.calls[1]![0]).toContain(line)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  edit(m.needed, "21")
  expect(screen.getByRole("status").textContent).toContain(
    "Units made 24. Spare units 3."
  )
  edit(m.finished, "1/3")
  edit(m.needed, "-1")
  expect(screen.getAllByRole("alert")).toHaveLength(2)
  expect(screen.queryByRole("img")).toBeNull()
  click(m.reset)
  expect(document.activeElement).toBe(screen.getByLabelText(m.finished))
  expect(screen.getAllByText(m.missing)).toHaveLength(2)
  click(m.example)
  expect(screen.getByRole("img").getAttribute("aria-label")).toBe(m.diagram)
})

test("isolates measurements in right-to-left cutting lists", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy + " · " + m.four }))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("\u20665 × 7¼″\u2069")
})
