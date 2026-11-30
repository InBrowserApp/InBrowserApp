import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import ChineseTextFormatter from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

describe("Chinese Text Formatter", () => {
  it("loads a focused sample and toggles formatting without changing the input", () => {
    render(<ChineseTextFormatter messages={messages} />)
    const source = screen.getByRole("textbox", {
      name: messages.input,
    }) as HTMLTextAreaElement
    const output = screen.getByRole("textbox", {
      name: messages.output,
    }) as HTMLTextAreaElement
    expect(output.value).toBe("")
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(document.activeElement).toBe(source)
    expect(source.value).toContain("支持API v2和3种格式")
    expect(output.value).toContain("支持 API v2 和 3 种格式")

    fireEvent.change(source, { target: { value: "运行API ， 检查3项。" } })
    expect(output.value).toBe("运行 API，检查 3 项。")
    fireEvent.click(
      screen.getByRole("checkbox", { name: messages.mixedSpacing })
    )
    expect(output.value).toBe("运行API，检查3项。")
    fireEvent.click(
      screen.getByRole("checkbox", { name: messages.punctuationSpacing })
    )
    expect(output.value).toBe("运行API ， 检查3项。")
    expect(source.value).toBe("运行API ， 检查3项。")
  })
})
