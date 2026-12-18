import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Generator from "./client"
import { translate } from "./core/nato"
import m from "./messages/en.json"
afterEach(cleanup)

test("keeps word boundaries distinct from literal slashes and preserves zeros", () => {
  const text = "  aJx\n\t0/9  "
  expect(translate(text, "encode").value).toBe(
    "Alfa Juliett X-ray / Zero Slash Nine"
  )
  expect(translate("alpha Juliet Xray/Zero slash NINER", "decode").value).toBe(
    "AJX 0/9"
  )
  const all = "ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789 @.-_+/'"
  expect(translate(translate(all, "encode").value!, "decode").value).toBe(all)
  expect(translate("  /   / Lima / /", "decode").value).toBe("L")
})
test("does not silently change non-ASCII letters or unknown tokens", () => {
  expect(translate("B ſ", "encode")).toEqual({
    error: "unsupported",
    position: 3,
  })
  expect(translate("Alfa / Kilo", "decode")).toEqual({
    error: "unknown",
    position: 2,
  })
  expect(translate("Alfa typo", "decode")).toEqual({
    error: "unknown",
    position: 2,
  })
  expect(translate("A".repeat(201), "encode").error).toBe("long")
  expect(translate("Alfa ".repeat(201), "decode").error).toBe("decodedLong")
  expect(translate(" ".repeat(2501), "decode").error).toBe("long")
})
test("switches directions, reports invalid input and disables actions for invalid results", () => {
  render(<Generator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const input = screen.getByRole("textbox")
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  screen.getByText("Bravo Juliett Dash Zero Seven")
  fireEvent.click(button(m.swap))
  expect(input).toHaveProperty("value", "Bravo Juliett Dash Zero Seven")
  expect(document.activeElement).toBe(input)
  screen.getByText("BJ-07")
  fireEvent.click(button(m.clear))
  fireEvent.click(button(m.example))
  screen.getByText("AL BX")
  for (const value of ["A", "Al", "Alf", "Alfa", "Alfa B", "Alfa X-"]) {
    fireEvent.change(input, { target: { value } })
    expect(screen.queryByRole("alert")).toBeNull()
  }
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.blur(input)
  screen.getByRole("alert")
  fireEvent.focus(input)
  for (const value of ["Alfa B ", "B B", "Alfa typo"]) {
    fireEvent.change(input, { target: { value } })
    screen.getByRole("alert")
  }
  screen.getByText(m.unknown.replace("{position}", "2"))
  expect(button(m.swap)).toHaveProperty("disabled", true)
  fireEvent.click(screen.getByLabelText(m.encode))
  expect(input).toHaveProperty("value", "BJ-07")
  fireEvent.change(input, { target: { value: "X".repeat(201) } })
  screen.getByText(m.long)
})
