// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import IpaKeyboard from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function openKeyboard() {
  render(<IpaKeyboard dir="ltr" messages={messages} />)
  return screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.transcription,
  })
}

function pressSymbol(glyph: string) {
  fireEvent.click(screen.getByRole("button", { name: `Insert ${glyph}` }))
}

describe("IPA keyboard", () => {
  it("replaces a selection and inserts a combining mark without its dotted circle", () => {
    const input = openKeyboard()
    fireEvent.input(input, { target: { value: "[cat]" } })
    input.setSelectionRange(2, 3)

    pressSymbol("æ")
    pressSymbol("◌̃")

    expect(input.value).toBe("[cæ̃t]")
    expect(input.selectionStart).toBe(4)
    expect(input.selectionEnd).toBe(4)
  })

  it("enters tone letters from the Tones tab as one key", () => {
    const input = openKeyboard()
    fireEvent.input(input, { target: { value: "ma" } })
    input.setSelectionRange(2, 2)
    fireEvent.mouseDown(screen.getByRole("tab", { name: messages.tones }), {
      button: 0,
    })

    pressSymbol("˧˦˨")

    expect(input.value).toBe("ma˧˦˨")
  })

  it("copies the current text after deleting an inserted IPA symbol", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    const input = openKeyboard()
    const copy = screen.getByRole<HTMLButtonElement>("button", {
      name: messages.copy,
    })

    fireEvent.input(input, { target: { value: "ab" } })
    input.setSelectionRange(2, 2)
    pressSymbol("ə")
    expect(input.value).toBe("abə")

    fireEvent.input(input, { target: { value: "ab" } })
    fireEvent.click(copy)
    await screen.findByRole("button", { name: messages.copied })
    expect(writeText).toHaveBeenCalledWith("ab")

    fireEvent.input(input, { target: { value: "" } })
    expect(copy.disabled).toBe(true)
  })

  it("loads an example, copies its exact transcription and clears the editor", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    const input = openKeyboard()
    const copy = screen.getByRole<HTMLButtonElement>("button", {
      name: messages.copy,
    })
    expect(copy.disabled).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(input.value).toBe("[fəˈnɛtɪks]")
    expect(screen.queryByRole("button", { name: messages.example })).toBeNull()

    fireEvent.click(copy)
    await screen.findByRole("button", { name: messages.copied })
    expect(writeText).toHaveBeenCalledWith("[fəˈnɛtɪks]")

    fireEvent.click(screen.getByRole("button", { name: messages.clear }))
    expect(input.value).toBe("")
    expect(copy.disabled).toBe(true)
  })
})
