import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import RemoveExtraSpaces from "./client"
import { cleanSpaces, defaults, inputLimit } from "./core/spaces"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

test("keeps empty cells, paragraph breaks, scripts and the last newline", () => {
  const input =
    "  Red   apple \t \t  5\u00a0kg \t  \r\n   \r\n  猫　犬\u2028  👉🏽  👨‍👩‍👧  \u2029 e\u0301\u200B \n"
  expect(cleanSpaces(input, defaults)).toBe(
    "Red apple\t\t5 kg\t\r\n\r\n猫　犬\u2028👉🏽 👨‍👩‍👧\u2029e\u0301\u200B\n"
  )
})
test("applies substitutions before trimming or collapsing runs", () => {
  const text = "  A\u00a0  B\t \t  C\u202fD   "
  expect(cleanSpaces(text, { ...defaults, tabs: true })).toBe("A B C D")
  expect(cleanSpaces(text, { ...defaults, nbsp: false, collapse: false })).toBe(
    "A\u00a0  B\t\tC\u202fD"
  )
  expect(cleanSpaces(text, { ...defaults, trim: false })).toBe(" A B\t \t C D ")
  expect(cleanSpaces(text, { ...defaults, tabs: true, collapse: false })).toBe(
    "A   B     C D"
  )
  expect(
    cleanSpaces(text, {
      ...defaults,
      trim: false,
      collapse: false,
      nbsp: false,
    })
  ).toBe(text)
})
test("handles long runs and whitespace-only rows", () => {
  expect(cleanSpaces(" ".repeat(inputLimit), defaults)).toBe("")
  expect(cleanSpaces(" \t  \t\n   \n", defaults)).toBe("\t\t\n\n")
})
test("shows change status, exports UTF-8, clears and recovers from oversize input", async () => {
  render(<RemoveExtraSpaces lang="en" messages={m} />)
  const input = screen.getByLabelText(m.source)
  const output = screen.getByLabelText(m.result) as HTMLTextAreaElement
  const edit = (value: string) => fireEvent.change(input, { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  expect(output.value).toBe(
    "Order details\n\nGreen tea\t2 boxes\nBlack tea\t1 box"
  )
  click(m.clear)
  expect(document.activeElement).toBe(input)
  expect(output.value).toBe("")
  edit("café")
  expect(screen.getByText(m.unchanged)).toBeTruthy()
  edit("café\u202f☕")
  expect(screen.getByText(m.replaced)).toBeTruthy()
  edit(" café \t ☕ ")
  fireEvent.click(screen.getByRole("checkbox", { name: m.tabs }))
  expect(output.value).toBe("café ☕")
  expect(screen.getByText(m.removed.replace("{count}", "4"))).toBeTruthy()
  click(m.download)
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(await blob.text()).toBe(output.value)
  expect(filename).toBe("cleaned-text.txt")
  edit("a".repeat(inputLimit + 1))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(output.value).toBe("")
  edit(" OK ")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(output.value).toBe("OK")
})

test("keeps text pasted before hydration when settings change", () => {
  const view = <RemoveExtraSpaces lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(view)
  const text = "  Before   hydration  "
  fireEvent.change(screen.getByLabelText(m.source), { target: { value: text } })
  render(view, { container, hydrate: true })
  const output = screen.getByLabelText(m.result) as HTMLTextAreaElement
  expect(output.value).toBe("Before hydration")
  fireEvent.click(screen.getByRole("checkbox", { name: m.collapse }))
  expect(output.value).toBe("Before   hydration")
  expect(screen.getByLabelText(m.source)).toHaveProperty("value", text)
})
