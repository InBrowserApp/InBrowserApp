import { afterEach, test, expect, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { readCalendar } from "@workspace/icalendar"
import { toISODate } from "@workspace/calendar-date"
import { calculate, initial, calendar, type Inputs } from "./schedule"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(values: Partial<Inputs> = {}, lang = "en") {
  return calculate(
    { ...initial, start: "2028-04-01", topics: m.sample, ...values },
    lang
  )
}
test("counts review days from each topic's own start and groups overlapping tasks", () => {
  const plan = run().plan!
  expect(plan.reviews).toBe(15)
  expect(
    plan.days
      .filter((d) => d.review.includes("Fractions"))
      .map((d) => toISODate(d.date))
  ).toEqual([
    "2028-04-02",
    "2028-04-04",
    "2028-04-08",
    "2028-04-15",
    "2028-05-01",
  ])
  expect(plan.days[1]).toMatchObject({
    learn: ["Decimals"],
    review: ["Fractions"],
  })
  expect(plan.days[3]!.review).toEqual(["Fractions", "Percentages"])
})
test("honors the exclusive exam cutoff and never silently drops new topics", () => {
  const plan = run({ exam: "2028-04-08" }).plan!
  expect(plan.excluded).toBe(9)
  expect(plan.reviews).toBe(6)
  expect(toISODate(plan.days.at(-1)!.date)).toBe("2028-04-06")
  expect(run({ exam: "2028-04-01" }).errors.exam).toBe("examError")
  expect(run({ exam: "2028-04-03" }).errors.exam).toBe("fitError")
  const fast = run({ exam: "2028-04-03", pace: "2" }).plan!
  expect(fast.days[1]).toMatchObject({
    learn: ["Percentages"],
    review: ["Fractions", "Decimals"],
  })
  expect(run({ pace: "3", exam: "2028-04-02" }).plan?.reviews).toBe(0)
})
test("preserves calendar days across leap years and validates the export range", () => {
  const plan = run({
    start: "2028-02-28",
    topics: " first\r\n\r\nsecond ",
    offsets: "1 3",
  }).plan!
  expect(plan.days.map((d) => toISODate(d.date))).toEqual([
    "2028-02-28",
    "2028-02-29",
    "2028-03-01",
    "2028-03-02",
    "2028-03-03",
  ])
  expect(plan.days[1]!.review).toEqual(["first"])
  expect(run({ start: "2027-02-29" }).errors.start).toBe("dateError")
  expect(run({ exam: "2028-04-31" }).errors.exam).toBe("dateError")
  expect(run({ start: "9999-12-28" }).errors.start).toBe("rangeError")
  expect(
    run({ start: "9999-12-28", exam: "9999-12-31" }).plan?.days
  ).toHaveLength(3)
})
test("rejects repeated or descending offsets, malformed numbers and oversized plans", () => {
  for (const offsets of [
    "",
    "0 1",
    "1 2 2",
    "7 3",
    "3.5",
    "1,,3",
    "1 366",
    "1 2 3 4 5 6 7 8 9 10 11 12 13",
  ])
    expect(run({ offsets }).errors.offsets).toBe("offsetsError")
  for (const pace of ["0", "101", "-2", "1e2", "2.1"])
    expect(run({ pace }).errors.pace).toBe("paceError")
  expect(run({ topics: "A\n".repeat(101) }).errors.topics).toBe("topicsError")
  expect(run({ topics: "日".repeat(151) }).errors.topics).toBe("topicsError")
  expect(run({ topics: " \n" }).plan).toBeUndefined()
})
test("accepts local digits and separators", () => {
  for (const [lang, offsets] of [
    ["ar", "١، ٣"],
    ["ja", "１、３"],
    ["hi", "१ ३"],
    ["th", "๑, ๓"],
  ] as const)
    expect(run({ offsets }, lang).plan).toEqual(run({ offsets: "1, 3" }).plan)
})
test("exports one all-day event per study day with both task lists intact", async () => {
  const days = run({ topics: "A, B; C\\D\nدرس 漢字", offsets: "1" }).plan!.days
  const data = await calendar(days, m)
  expect(data).toContain("DTSTART;VALUE=DATE:20280401")
  const events = readCalendar(data)
  expect(events.map((e) => e.start?.value)).toEqual([
    "2028-04-01",
    "2028-04-02",
    "2028-04-03",
  ])
  expect(events[1]!.description).toBe(
    "Learn\n• درس 漢字\n\nReview\n• A, B; C\\D"
  )
  expect(events[2]!.title).toContain("درس 漢字")
  expect(new Set(events.map((e) => e.uid)).size).toBe(3)
})
test("copies the full schedule and hides stale exports until corrections are made", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  click(m.example)
  const topics = screen.getByLabelText<HTMLTextAreaElement>(m.topics)
  expect(document.activeElement).toBe(topics)
  expect([topics.selectionStart, topics.selectionEnd]).toEqual([
    0,
    m.sample.length,
  ])
  fill(m.start, "2028-04-01")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("May 3, 2028\nReview\n• Percentages")
  )
  fill(m.pace, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.paceError)
  expect(screen.queryByText(m.download)).toBeNull()
  fill(m.pace, "1")
  expect(screen.getByText(m.download)).toBeDefined()
  click(m.clear)
  expect(document.activeElement).toBe(topics)
  expect(screen.getByText(m.prompt)).toBeDefined()
})

test("keeps the user's study settings when inserting example topics", () => {
  render(<Calculator lang="en" messages={m} />)
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  fill(m.start, "2028-04-01")
  fill(m.exam, "2028-04-03")
  fill(m.pace, "2")
  fill(m.offsets, "3 5")
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(
    screen.getAllByRole("time").map((el) => el.getAttribute("datetime"))
  ).toEqual(["2028-04-01", "2028-04-02"])
  expect(screen.getByRole("status").textContent).toContain(m.excluded)
  expect(screen.getByDisplayValue("3 5")).toBeDefined()
})
