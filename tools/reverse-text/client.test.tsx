import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { reverse } from "./core/back"
import m from "./messages/en.json"

afterEach(cleanup)
test("reverses graphemes, including line breaks only when requested", () => {
  const input = "A👍🏾e\u0301\n👩‍👧🇨🇦\n"
  expect(reverse(input, "all").value).toBe("\n🇨🇦👩‍👧\ne\u0301👍🏾A")
  expect(reverse(input, "each").value).toBe("e\u0301👍🏾A\n🇨🇦👩‍👧\n")
})
test("keeps whitespace slots, duplicate rows and a terminal newline", () => {
  expect(reverse("  red\tblue!  green \n\n  \na b", "words").value).toBe(
    "  green\tblue!  red \n\n  \nb a"
  )
  expect(reverse("x\ny\ny\n\nz\n", "lines").value).toBe("z\n\ny\ny\nx\n")
  expect(reverse("a\nb", "lines").value).toBe("b\na")
  expect(reverse("a\n\n", "lines").value).toBe("\na\n")
})
test("keeps line and word operations available without grapheme segmentation", () => {
  vi.stubGlobal("Intl", {})
  try {
    expect(reverse("A", "each").error).toBe("unsupported")
    expect(reverse("A B", "words").value).toBe("B A")
  } finally {
    vi.unstubAllGlobals()
  }
})
test("switches modes, clears oversized results and restores input focus", () => {
  render(<Client messages={m} />)
  const source = screen.getByLabelText(m.input)
  const output = screen.getByLabelText(m.output) as HTMLTextAreaElement
  const enter = (value: string) =>
    fireEvent.change(source, { target: { value } })
  fireEvent.click(screen.getByText(m.example))
  expect(output.value).toBe(reverse(m.sample, "all").value)
  fireEvent.change(screen.getByLabelText(m.mode), {
    target: { value: "lines" },
  })
  enter("a\nb")
  expect(output.value).toBe("b\na")
  enter("a".repeat(50000))
  expect(output.value).toHaveLength(50000)
  enter("b".repeat(50001))
  expect(output.value).toBe("")
  expect(screen.getByRole("alert").textContent).toBe(m.long)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(source)
  expect(screen.queryByRole("alert")).toBeNull()
})
