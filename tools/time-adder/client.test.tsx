import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import TimeAdder from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("loads a replaceable example and clears it without leaving stale results", () => {
  render(<TimeAdder lang="en" messages={messages} />)
  const example = screen.getByRole("button", { name: messages.example })
  const copy = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.copy,
  })
  expect(copy.disabled).toBe(true)
  fireEvent.click(example)
  expect(screen.getByText("2:10:00")).toBeTruthy()
  expect(screen.getByText("2.1667")).toBeTruthy()
  expect(copy.disabled).toBe(false)
  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe("")
  expect(copy.disabled).toBe(true)
})

test.each([
  ["de", "-26,25"],
  ["sv", "-26,25"],
  ["he", "-26.25"],
])(
  "blocks a partial sum and copies a spreadsheet-ready signed total in %s",
  async (lang, expected) => {
    const clipboard = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue()
    render(<TimeAdder lang={lang} messages={messages} />)
    const field = screen.getByLabelText<HTMLTextAreaElement>(messages.input)
    fireEvent.change(field, { target: { value: "1:30\n-27:75" } })
    expect(screen.getByRole("alert").textContent).toContain("line 2")
    expect(field.value).toBe("1:30\n-27:75")
    expect(
      screen.getByRole<HTMLButtonElement>("button", {
        name: messages.copyDecimal,
      }).disabled
    ).toBe(true)
    fireEvent.change(field, { target: { value: "1:30\n-27:45" } })
    expect(screen.queryByRole("alert")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: messages.copy }))
    fireEvent.click(screen.getByRole("button", { name: messages.copyDecimal }))
    await waitFor(() =>
      expect(clipboard.mock.calls).toEqual([["-26:15:00"], [expected]])
    )
  }
)
