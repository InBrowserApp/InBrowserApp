import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Converter from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("edits either field, formats bytes and clears stale output", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Converter lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const text = screen.getByLabelText(m.text)
  const binary = screen.getByLabelText(m.binary)
  click(m.example)
  expect(text).toHaveProperty("value", "Hi 👋")
  click(m.clear)
  expect(document.activeElement).toBe(text)
  fireEvent.change(text, { target: { value: "Hi" } })
  click(m.compact)
  expect(binary).toHaveProperty("value", "0100100001101001")
  click(m.copyBinary)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("0100100001101001")
  click(m.group)
  expect(binary).toHaveProperty("value", "01001000 01101001")
  fireEvent.change(binary, { target: { value: "11111111" } })
  expect(screen.getByRole("alert").textContent).toBe(m.utf8)
  expect(text).toHaveProperty("value", "")
  expect(screen.getByRole("button", { name: m.copyText })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.change(binary, { target: { value: "01000001" } })
  expect(text).toHaveProperty("value", "A")
  expect(screen.queryByRole("alert")).toBeNull()
})

test("keeps decoded CRLF when regrouping and uses LF after a text edit", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Converter lang="en" messages={m} />)
  const binary = screen.getByLabelText(m.binary)
  const text = screen.getByLabelText(m.text)
  fireEvent.change(binary, {
    target: { value: "01000001 00001101 00001010 01000010" },
  })
  fireEvent.click(screen.getByRole("button", { name: m.compact }))
  fireEvent.click(screen.getByRole("button", { name: m.copyText }))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("A\r\nB")
  fireEvent.change(text, { target: { value: "A\nBC" } })
  expect(binary).toHaveProperty("value", "01000001 00001010 01000010 01000011")
})
