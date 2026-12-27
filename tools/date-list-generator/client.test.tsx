import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Generator from "./client"
import { generate, defaults, type Options } from "./dates"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

const sample = defaults(new Date(2024, 0, 31))
function run(options: Partial<Options>, lang = "en") {
  const result = generate({ ...sample, ...options }, lang)
  return typeof result === "string" ? result : result.text()
}
test("clamps short months without losing the original day and handles leap centuries", () => {
  expect(run({ repeat: "month", end: "2024-04-30" })).toBe(
    "2024-01-31\n2024-02-29\n2024-03-31\n2024-04-30"
  )
  expect(run({ repeat: "month", start: "1900-01-31", end: "1900-02-28" })).toBe(
    "1900-01-31\n1900-02-28"
  )
  expect(
    run({
      repeat: "month",
      step: "12",
      start: "1996-02-29",
      end: "2000-02-29",
      format: "DD.MM.YYYY",
    })
  ).toBe("29.02.1996\n28.02.1997\n28.02.1998\n28.02.1999\n29.02.2000")
  expect(run({ repeat: "month", start: "9999-12-31", end: "9999-12-31" })).toBe(
    "9999-12-31"
  )
})
test("filters weekends or weekdays inclusively, ignoring inactive interval values", () => {
  expect(
    run({ repeat: "weekends", names: true, step: "0", format: "MM/DD/YYYY" })
  ).toBe("02/03/2024\tSaturday\n02/04/2024\tSunday")
  expect(run({ repeat: "weekdays", format: "YYYYMMDD" })).toBe(
    "20240131\n20240201\n20240202\n20240205\n20240206"
  )
  expect(run({ repeat: "weekends", end: sample.start })).toBe("empty")
})
test("keeps calendar dates across DST and supports localized digits", () => {
  expect(
    run(
      { repeat: "week", start: "2024-03-03", end: "2024-03-31", step: "٢" },
      "ar"
    )
  ).toBe("2024-03-03\n2024-03-17\n2024-03-31")
  expect(run({ step: "๕", format: "DD/MM/YYYY" }, "th")).toBe(
    "31/01/2024\n05/02/2024"
  )
  expect(run({ start: "0001-01-01", end: "0001-01-02" })).toBe(
    "0001-01-01\n0001-01-02"
  )
})
test("rejects malformed dates and intervals and caps the output", () => {
  for (const start of ["", "0000-12-31", "2023-02-29", "2024-13-01"])
    expect(run({ start })).toBe("invalid")
  expect(run({ end: "" })).toBe("invalid")
  expect(run({ end: "2024-01-01" })).toBe("reversed")
  for (const step of ["", "0", "1.5", "-3", "10000"])
    expect(run({ step })).toBe("badStep")
  expect(run({ end: "9999-12-31" })).toBe("limit")
})
test("previews 100, exports the full column, clears invalid results and resets", async () => {
  render(<Generator messages={m} lang="en" />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const button = (name: string) => screen.getByRole("button", { name })
  const output = screen.getByLabelText(m.output) as HTMLTextAreaElement
  change(m.start, "2024-01-01")
  change(m.end, "2024-12-31")
  expect(output.value.split("\n")).toHaveLength(100)
  screen.getByText(m.preview)
  fireEvent.click(screen.getByLabelText(m.names))
  fireEvent.click(button(m.download))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("date-list.txt")
  expect((await blob.text()).split("\n")).toHaveLength(366)
  change(m.step, "0")
  expect(output.value).toBe("")
  expect(button(m.copy)).toHaveProperty("disabled", true)
  expect(button(m.download)).toHaveProperty("disabled", true)
  screen.getByText(m.badStep)
  change(m.repeat, "weekends")
  expect(screen.queryByText(m.badStep)).toBeNull()
  change(m.repeat, "month")
  change(m.step, "2")
  change(m.format, "DD/MM/YYYY")
  expect(output.value).toContain("01/03/2024\tFriday")
  change(m.end, "2023-01-01")
  screen.getByText(m.reversed)
  fireEvent.click(button(m.reset))
  expect(output.value.split("\n")).toHaveLength(7)
})
