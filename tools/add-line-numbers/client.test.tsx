import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import AddLineNumbers from "./client"
import { numberLines } from "./core/number"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

test("preserves mixed separators, whitespace and non-BMP characters", () => {
  expect(
    numberLines(" a\r\n \t\r🍊\n\u2028文\u2029", "009", "paren", false, "en")
  ).toEqual({ count: 3, text: "009)  a\r\n \t\r010) 🍊\n\u2028011) 文\u2029" })
  expect(numberLines("a\n\nb\n", "0", "tab", true, "en").text).toBe(
    "0\ta\n1\t\n2\tb\n"
  )
  expect(numberLines("", "0", "space", true, "en").count).toBe(0)
  expect(numberLines("\n", "1", "space", true, "en").text).toBe("1 \n")
})

test("accepts localized digits and expands beyond the initial width", () => {
  expect(numberLines("a\nb", "٠٠١", "colon", false, "ar").text).toBe(
    "001: a\n002: b"
  )
  expect(numberLines("a\nb", "999", "period", false, "en").text).toBe(
    "999. a\n1000. b"
  )
  for (const start of ["", "-1", "2.5", "1e2", "1,000", "0000000000"])
    expect(numberLines("a", start, "period", false, "en").error).toBe("invalid")
})

test("enforces line and length limits without truncation", () => {
  const number = (text: string) => numberLines(text, "1", "space", false, "en")
  const max = "x\n".repeat(100000)
  expect(number(max).count).toBe(100000)
  expect(number(max + "x").error).toBe("large")
  expect(number(max + "\n\n").error).toBe("large")
  expect(number("x".repeat(1000000)).count).toBe(1)
  expect(number("x".repeat(1000001)).error).toBe("large")
})

test("exports the live result and retains settings after clearing", async () => {
  render(<AddLineNumbers messages={m} lang="en" />)
  const input = screen.getByLabelText(m.source) as HTMLTextAreaElement
  const output = screen.getByLabelText(m.output) as HTMLTextAreaElement
  const save = screen.getByText(m.download) as HTMLButtonElement
  expect(save.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  expect(input.value).toBe(m.sample)
  fireEvent.change(input, { target: { value: "\n".repeat(100001) } })
  expect(input.getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  expect(save.disabled).toBe(true)
  fireEvent.change(input, { target: { value: "x\n\ny" } })
  fireEvent.change(screen.getByLabelText(m.start), { target: { value: "-3" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(output.value).toBe("")
  fireEvent.change(screen.getByLabelText(m.start), { target: { value: "07" } })
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "paren" } })
  fireEvent.click(screen.getByRole("checkbox"))
  expect(output.value).toBe("07) x\n08) \n09) y")
  fireEvent.click(save)
  expect(await vi.mocked(downloadBlob).mock.calls[0]![0].text()).toBe(
    output.value
  )
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(input)
  expect(output.value).toBe("")
  fireEvent.change(input, { target: { value: "new" } })
  expect(output.value).toBe("07) new")
})
