// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Sheet } from "./core/contacts"
type Reply = Sheet[] | "failed"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class TestWorker {
  static latest: TestWorker
  constructor() {
    TestWorker.latest = this
  }
  onmessage!: (event: { data: Reply }) => void
  onerror!: () => void
  onmessageerror!: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  respond(data: Reply) {
    act(() => this.onmessage({ data }))
  }
}
function setup() {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([""], "test.xlsx")] },
    })
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
const sheet: Sheet = {
  name: "Team",
  missing: false,
  columns: ["A", "C", "F", "G"],
  rows: [
    { A: "Name", C: "Mobile", F: "Mobile" },
    { A: "Sam", C: "0123", F: "+12125550123" },
    { A: "Jo" },
    { C: "555" },
  ],
}
function choose(name: string, value: string) {
  fireEvent.change(screen.getByRole("combobox", { name }), {
    target: { value },
  })
}
test("uses the first matching column, supports remapping, and exports vCard text", async () => {
  const pick = setup()
  pick()
  screen.getByText(m.busy)
  TestWorker.latest.respond([sheet])
  screen.getByText("0123", { selector: "bdi" })
  choose(m.phone, "F")
  screen.getByText("+12125550123", { selector: "bdi" })
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("test.vcf")
  const reader = new FileReader()
  const text = await new Promise<string>((resolve) => {
    reader.onload = () => resolve(String(reader.result))
    reader.readAsText(blob)
  })
  expect(text).toContain("FN:Sam\r\nTEL:+12125550123")
  expect(text).not.toContain("TEL:0123")
  expect(text.match(/BEGIN:VCARD/g)).toHaveLength(2)
  choose(m.email, "F")
  expect(
    screen.getByRole<HTMLSelectElement>("combobox", { name: m.phone }).value
  ).toBe("")
  choose(m.email, "")
  choose(m.fullName, "")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.download }).disabled
  ).toBe(true)
})
test("switches sheets, includes headerless data and blocks scientific phone strings", () => {
  const pick = setup()
  pick()
  TestWorker.latest.respond([
    sheet,
    {
      name: "More",
      columns: ["B"],
      missing: true,
      rows: [{ B: "1.5E+09" }, { B: "789" }],
    },
  ])
  choose(m.sheet, "1")
  screen.getByText(m.missing)
  choose(m.phone, "B")
  screen.getByText(m.scientific)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.download }).disabled
  ).toBe(true)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.queryByText(m.scientific)).toBeNull()
})
test("clears the example and handles empty, failed and replaced reads", () => {
  const pick = setup()
  click(m.example)
  screen.getByText("Alex Rivera", { selector: "bdi" })
  click(m.clear)
  pick()
  const old = TestWorker.latest
  pick()
  old.respond([sheet])
  expect(screen.queryByText("Sam")).toBeNull()
  TestWorker.latest.respond([])
  screen.getByText(m.empty)
  pick()
  act(() => TestWorker.latest.onerror())
  screen.getByText(m.failed)
})

test("does not export the headings of an otherwise empty workbook as a person", () => {
  const pick = setup()
  pick()
  TestWorker.latest.respond([{ ...sheet, rows: [sheet.rows[0]!] }])
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.download }).disabled
  ).toBe(true)
})
