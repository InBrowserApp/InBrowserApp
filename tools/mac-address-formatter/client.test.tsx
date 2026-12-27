import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Formatter from "./client"
import { convert } from "./format"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

const raw = "00005e0053ab"
const dotted = "0000.5e00.53ab"
const colon = "00:00:5E:00:53:AB"
const hyphen = "00-00-5E-00-53-AB"
test("normalizes mixed lines without dropping duplicates or leading zeros", () => {
  const source = "  " + raw + " \r\n\r" + dotted + "\n" + colon + "\n" + hyphen
  expect(convert(source, "colon", false)).toEqual({
    text: Array(4).fill(colon).join("\n"),
    count: 4,
  })
  expect(convert(colon, "dotted", true).text).toBe(dotted)
  expect(convert(dotted, "hyphen", false).text).toBe(hyphen)
  expect(convert(hyphen, "plain", true).text).toBe(raw)
  expect(convert("000000000000\nFFFFFFFFFFFF", "plain", true).text).toBe(
    "000000000000\nffffffffffff"
  )
})
test("rejects mixed separators, prefixes, 64-bit identifiers and invalid hex on the original line", () => {
  for (const bad of [
    "00:00-5E:00:53:AB",
    "00005E",
    raw + "/24",
    raw + "0000",
    "00:00:5E:00:53:ZB",
  ]) {
    expect(convert(colon + "\n  \n" + bad, "plain", true)).toEqual({
      invalid: 3,
    })
  }
})
test("enforces batch limits without partial results", () => {
  const batch = (colon + "\n").repeat(5000)
  expect(convert(batch, "plain", false).count).toBe(5000)
  expect(convert(batch + raw, "plain", false)).toEqual({ limit: true })
  expect(convert(" ".repeat(100001), "plain", false)).toEqual({ limit: true })
})
function setup() {
  render(<Formatter lang="en" messages={m} />)
  return {
    area: screen.getByLabelText(m.input) as HTMLTextAreaElement,
    out: screen.getByLabelText(m.output) as HTMLTextAreaElement,
  }
}
const button = (name: string) => screen.getByRole("button", { name })
test("locates errors, restores output on correction and exports the selected notation", async () => {
  const { area, out } = setup()
  fireEvent.click(button(m.example))
  expect(out.value.split("\n")).toHaveLength(3)
  fireEvent.click(button(m.clear))
  expect(out.value).toBe("")
  fireEvent.change(area, { target: { value: raw + "\n\nbad\n" + raw } })
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.locate))
  expect(area.value.slice(area.selectionStart, area.selectionEnd)).toBe("bad")
  fireEvent.change(area, { target: { value: raw } })
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "dotted" },
  })
  fireEvent.click(screen.getByLabelText(m.lower))
  expect(out.value).toBe(dotted)
  fireEvent.click(button(m.download))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("mac-addresses.txt")
  expect(await blob.text()).toBe(dotted)
})
test("blocks oversized paste and clears stale downloads until the next edit", () => {
  const { area, out } = setup()
  fireEvent.change(area, { target: { value: raw } })
  const paste = (value: string) =>
    fireEvent.paste(area, { clipboardData: { getData: () => value } })
  expect(paste(" ")).toBe(true)
  expect(paste("a".repeat(100001))).toBe(false)
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(area.value).toBe(raw)
  expect(out.value).toBe("")
  fireEvent.change(area, { target: { value: colon } })
  expect(out.value).toBe(colon)
})
