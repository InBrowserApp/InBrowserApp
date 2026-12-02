import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import KoreanRomanizationConverter from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("previews a sample, copies edits, and clears both fields", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })

  render(<KoreanRomanizationConverter messages={messages} />)
  const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.inputLabel,
  })
  const output = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.outputLabel,
  })
  const example = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.exampleLabel,
  })
  const copy = () =>
    screen.getByRole<HTMLButtonElement>("button", {
      name: messages.copyLabel,
    })

  expect(output.readOnly).toBe(true)
  expect(copy().disabled).toBe(true)
  fireEvent.click(example)
  expect(output.value).toContain("annyeonghaseyo!")
  expect(document.activeElement).toBe(output)
  expect(example.disabled).toBe(true)

  fireEvent.change(input, { target: { value: "한글  ABC!\n한국어" } })
  expect(output.value).toBe("hangeul  ABC!\nhangugeo")
  fireEvent.click(copy())
  await screen.findByRole("button", { name: messages.copiedLabel })
  expect(writeText).toHaveBeenCalledWith(output.value)

  fireEvent.click(screen.getByRole("button", { name: messages.clearLabel }))
  expect(input.value).toBe("")
  expect(output.value).toBe("")
  expect(document.activeElement).toBe(input)
})
