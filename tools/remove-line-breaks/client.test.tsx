import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import RemoveLineBreaks from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

describe("Remove Line Breaks", () => {
  it("previews a sample, rejoins it without changing the source and clears both fields", () => {
    render(<RemoveLineBreaks messages={messages} lang="en" />)
    const source = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.source,
    })
    const result = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.result,
    })
    const copy = screen.getByRole<HTMLButtonElement>("button", {
      name: messages.copy,
    })
    expect(copy.disabled).toBe(true)
    fireEvent.click(screen.getByText(messages.example))
    expect(document.activeElement).toBe(source)
    expect(result.value).toBe(
      "The library will stay open until 8 pm on Thursday.\n\nPlease return books at the front desk."
    )
    expect(copy.disabled).toBe(false)
    fireEvent.change(source, { target: { value: "abc\ndef\n\nghi" } })
    expect(result.value).toBe("abc def\n\nghi")
    fireEvent.click(
      screen.getByRole("checkbox", { name: messages.keepParagraphs })
    )
    expect(result.value).toBe("abc def ghi")
    fireEvent.click(screen.getByRole("checkbox", { name: messages.addSpaces }))
    expect(result.value).toBe("abcdefghi")
    expect(source.value).toBe("abc\ndef\n\nghi")
    fireEvent.click(screen.getByText(messages.clear))
    expect(result.value).toBe("")
    expect(source.value).toBe("")
    expect(document.activeElement).toBe(source)
    expect(copy.disabled).toBe(true)
  })

  it("joins Chinese without spaces by default and lets readers opt in", () => {
    render(<RemoveLineBreaks messages={messages} lang="zh-CN" />)
    const result = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.result,
    })
    fireEvent.change(screen.getByLabelText(messages.source), {
      target: { value: "你好\n世界" },
    })
    expect(result.value).toBe("你好世界")
    fireEvent.click(screen.getByText(messages.addSpaces))
    expect(result.value).toBe("你好 世界")
  })
})
