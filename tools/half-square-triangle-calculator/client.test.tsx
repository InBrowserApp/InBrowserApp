import { inches } from "@workspace/quilt-cutting"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate } from "./cutting"
import m from "./messages/en.json"

afterEach(() => {
  vi.restoreAllMocks()
  cleanup()
})

const plan = (finished: string, needed = "17", extra = false, lang = "en") =>
  calculate({ finished, needed, extra }, lang)

test("matches the cutting chart and counts whole pairs of starting squares", () => {
  expect(plan("3").result).toEqual({
    finished: 24,
    needed: 17,
    trim: 28,
    plans: [
      { method: "two", cut: 31, each: 9, made: 18, spare: 1 },
      { method: "four", cut: 44, each: 5, made: 20, spare: 3 },
      { method: "eight", cut: 62, each: 3, made: 24, spare: 7 },
    ],
  })
  expect(plan("2", "8").result!.plans[2]).toMatchObject({
    cut: 46,
    each: 1,
    spare: 0,
  })
  expect(plan("3", "1", true).result!.plans.map((p) => p.cut)).toEqual([
    33, 47, 66,
  ])
  expect(inches(4, String)).toBe("½″")
  expect(inches(62, String)).toBe("7¾″")
})

test("leaves enough to trim after the diagonal or perimeter seams", () => {
  for (let n = 4; n <= 480; n++)
    for (const extra of [false, true]) {
      const sheet = plan(String(n / 8), "9999", extra).result!
      const [pair, four, eight] = sheet.plans
      expect(sheet.trim).toBe(n + 4)
      const target = sheet.trim + (extra ? 2 : 0)
      expect(eight.cut).toBe(2 * pair.cut)
      // A diagonal seam ¼″ away from the cut reduces the opened side by √2 × ¼″.
      expect(pair.cut - 2 * Math.SQRT2).toBeGreaterThanOrEqual(target)
      expect(pair.cut - 1 - 2 * Math.SQRT2).toBeLessThan(target)
      expect((four.cut - 4) ** 2).toBeGreaterThanOrEqual(2 * target ** 2)
      expect((four.cut - 5) ** 2).toBeLessThan(2 * target ** 2)
    }
})

test("reads local digits, decimals and fractions while rejecting ambiguous or off-grid cuts", () => {
  for (const [raw, lang] of [
    ["3⅜″", "en"],
    ['3 ⅜"', "en"],
    ["27/8", "en"],
    ["3-3/8", "en"],
    ["3,375", "de"],
    ["３ ３／８", "ja"],
    ["٣ ٣/٨", "ar"],
    ["\u20663 ⅜\u2069", "he"],
  ] as const)
    expect(plan(raw, "17", false, lang).result!.finished).toBe(27)
  expect(plan("½", "१७", false, "hi").result!.needed).toBe(17)
  for (const raw of [
    "3 /",
    "-2",
    "3 4/4",
    "2 1/0",
    "1/3",
    "4/0",
    "3..1",
    "3.1250001",
    "3 2/3",
    "61",
    "2e1",
    "⅜",
    "60⅛",
    "3--1/2",
    "3½½",
  ])
    expect(plan(raw).errors.finished).toBe("badSize")
  for (const raw of ["0", "1.5", "-1", "1,000", "10000", "1e2"])
    expect(plan("3", raw).errors.needed).toBe("badCount")
})

function edit(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

test("edits, clears and restores plans and copies the chosen method", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator messages={m} lang="en" />)
  expect(
    screen.getAllByRole("img").map((img) => img.querySelectorAll("path").length)
  ).toEqual([2, 2, 5])
  edit(m.finished, "3 3/8")
  edit(m.needed, "8")
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.getByText("3⅞″")).toBeTruthy()
  click(m.copy + " · " + m.eight)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  const text = write.mock.calls[0]![0]
  for (const line of [
    m.eightGuide,
    m.cut + "  9″",
    m.trim + "  3⅞″",
    m.each + "  1",
    m.spare + "  0",
  ])
    expect(text).toContain(line)
  edit(m.finished, "1/3")
  edit(m.needed, "-5")
  expect(screen.getAllByRole("alert")).toHaveLength(2)
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.reset)
  expect(document.activeElement).toBe(screen.getByLabelText(m.finished))
  expect(screen.getAllByText(m.missing)).toHaveLength(2)
  click(m.example)
  expect(screen.getByText("3⅞″")).toBeTruthy()
  expect(screen.getAllByRole("img")).toHaveLength(3)
})

test("keeps measurements together in RTL and lets the user retry copying", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockRejectedValueOnce(Error())
    .mockResolvedValue()
  render(<Calculator messages={m} lang="he" />)
  const button = screen.getByRole("button", { name: m.copy + " · " + m.four })
  fireEvent.click(button)
  expect(await screen.findByText(m.failed)).toBeTruthy()
  fireEvent.click(button)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[1]![0]).toContain("\u20665½″\u2069")
})
