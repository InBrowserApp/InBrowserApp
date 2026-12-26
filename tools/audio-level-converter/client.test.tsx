// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
test("editing a new source updates every other value and clear restores focus", () => {
  render(<Client lang="en" messages={m} />)
  const field = (name: string) =>
    screen.getByLabelText(name) as HTMLInputElement
  expect(field(m.rms).value).toBe("1.228292")
  fireEvent.click(screen.getByText("−10 dBV"))
  expect(field(m.rms).value).toBe("0.3162278")
  fireEvent.change(field(m.pp), { target: { value: "2" } })
  expect(field(m.peak).value).toBe("1")
  fireEvent.change(field(m.rms), { target: { value: "0" } })
  screen.getByRole("alert")
  expect(field("dBV").value).toBe("")
  fireEvent.click(screen.getByText(m.clear))
  expect(field(m.rms).value).toBe("")
  expect(document.activeElement).toBe(field("dBu"))
})
