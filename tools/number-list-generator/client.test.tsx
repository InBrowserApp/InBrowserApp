import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Generator from "./client"
import { generate, type Inputs } from "./numbers"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const sample = {
  start: "007",
  end: "012",
  step: "2",
  prefix: "INV-",
  suffix: ".txt",
}
function list(overrides: Partial<Inputs>, lang = "en") {
  return generate(
    { ...sample, prefix: "", suffix: "", ...overrides },
    "space",
    lang
  )
}
test("renders padded filenames and stops before passing the bound", () => {
  expect(generate(sample, "comma", "en").result?.text()).toBe(
    "INV-007.txt, INV-009.txt, INV-011.txt"
  )
  expect(list({ start: "10", end: "1" }).result?.text()).toBe("10 8 6 4 2")
  expect(list({ start: "-2", end: "002" }).result?.text()).toBe("-002 000 002")
  expect(list({ start: "-00", end: "0" }).result?.text()).toBe("00")
  expect(list({ start: "098", end: "101" }).result?.text()).toBe("098 100")
})
test("accepts localized digits and keeps large endpoints exact", () => {
  expect(list({ start: "٠٠٣", end: "١" }, "ar").result?.text()).toBe("003 001")
  expect(list({ start: "๐๑", end: "๓" }, "th").result?.text()).toBe("01 03")
  expect(
    list({
      start: "-999999999999999",
      end: "999999999999999",
      step: "999999999999999",
    }).result?.text()
  ).toBe("-999999999999999 0 999999999999999")
})
test("handles blank, malformed, and oversized inputs", () => {
  expect(list({ start: "" })).toEqual({ errors: {} })
  for (const start of ["1.5", "1,000", "1e3", "1234567890123456"])
    expect(list({ start }).errors.start).toBe("integer")
  for (const step of ["0", "-1", "3.1"])
    expect(list({ step }).errors.step).toBe("positive")
  expect(list({ start: "0", end: "100000", step: "1" }).error).toBe("large")
  const limit = { start: "1", end: "100000", step: "1" }
  expect(list({ ...limit, prefix: "A".repeat(34) }).result?.count).toBe(100000)
  expect(list({ ...limit, prefix: "A".repeat(35) }).error).toBe("long")
})
test("downloads the whole list, rejects an invalid step and resets", async () => {
  render(<Generator messages={m} lang="en" />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const button = (name: string) => screen.getByRole("button", { name })
  change(m.end, "100001")
  screen.getByText(m.large)
  expect(button(m.download)).toHaveProperty("disabled", true)
  change(m.end, "105")
  change(m.separator, "tab")
  const output = screen.getByLabelText(m.output) as HTMLTextAreaElement
  expect(output.value.split("\t")).toHaveLength(100)
  expect(output.getAttribute("aria-describedby")).toBe(
    screen.getByText(m.preview).id
  )
  fireEvent.click(button(m.download))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("number-list.txt")
  expect((await blob.text()).split("\t").slice(99)).toEqual([
    "100",
    "101",
    "102",
    "103",
    "104",
    "105",
  ])
  change(m.step, "0")
  screen.getByText(m.positive)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  expect(button(m.download)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.reset))
  expect(output.hasAttribute("aria-describedby")).toBe(false)
  expect(output.value).toBe("1\n2\n3\n4\n5\n6\n7\n8\n9\n10")
  expect(screen.queryByRole("alert")).toBeNull()
})
