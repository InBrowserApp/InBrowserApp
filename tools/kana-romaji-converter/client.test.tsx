import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import KanaRomajiConverter from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

describe("KanaRomajiConverter", () => {
  it("shows a sample, clears it with focus, and converts the same romaji into either kana", () => {
    render(<KanaRomajiConverter messages={messages} />)
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(
      (screen.getByLabelText(messages.romajiOutput) as HTMLTextAreaElement)
        .value
    ).toContain("gakkouni")
    expect(document.activeElement).toBe(
      screen.getByLabelText(messages.kanaInput)
    )

    fireEvent.click(screen.getByRole("button", { name: messages.clear }))
    fireEvent.click(screen.getByRole("radio", { name: messages.toHiragana }))
    const input = screen.getByLabelText(messages.romajiInput)
    fireEvent.change(input, { target: { value: "matcha" } })
    expect(
      (screen.getByLabelText(messages.hiraganaOutput) as HTMLTextAreaElement)
        .value
    ).toBe("まっちゃ")

    fireEvent.click(screen.getByRole("radio", { name: messages.toKatakana }))
    expect((input as HTMLTextAreaElement).value).toBe("matcha")
    expect(
      (screen.getByLabelText(messages.katakanaOutput) as HTMLTextAreaElement)
        .value
    ).toBe("マッチャ")
  })
})
