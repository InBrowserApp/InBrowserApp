import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import MarkdownTableEditor from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function output() {
  return (
    screen.getByRole("textbox", {
      name: messages.output,
    }) as HTMLTextAreaElement
  ).value
}

describe("Markdown Table Editor", () => {
  it("edits and aligns a table and adds or removes columns and rows", () => {
    render(<MarkdownTableEditor messages={messages} />)
    fireEvent.change(screen.getByRole("textbox", { name: "Column 1 header" }), {
      target: { value: "Item" },
    })
    fireEvent.click(screen.getByRole("button", { name: messages.addColumn }))
    fireEvent.click(screen.getByRole("button", { name: messages.addRow }))
    fireEvent.change(screen.getByRole("textbox", { name: "Row 2, column 3" }), {
      target: { value: "2 | 3" },
    })
    fireEvent.change(
      screen.getByRole("combobox", { name: "Alignment for column 3" }),
      {
        target: { value: "right" },
      }
    )
    expect(output()).toBe(
      "| Item |  |  |\n| --- | --- | ---: |\n|  |  |  |\n|  |  | 2 \\| 3 |"
    )
    fireEvent.click(screen.getByRole("button", { name: "Delete row 1" }))
    fireEvent.click(screen.getByRole("button", { name: "Delete column 2" }))
    expect(output()).toBe("| Item |  |\n| --- | ---: |\n|  | 2 \\| 3 |")
    fireEvent.click(screen.getByRole("button", { name: "Delete column 2" }))
    expect(
      (
        screen.getByRole("button", {
          name: "Delete column 1",
        }) as HTMLButtonElement
      ).disabled
    ).toBe(true)
  })

  it("keeps the grid on invalid import and replaces it after a correction", () => {
    render(<MarkdownTableEditor messages={messages} />)
    const original = output()
    fireEvent.click(screen.getByRole("button", { name: messages.import }))
    const input = screen.getByRole("textbox", { name: messages.source })
    fireEvent.change(input, { target: { value: "Item\tQuantity\nPen\t2" } })
    fireEvent.click(screen.getByRole("button", { name: messages.load }))
    expect(screen.getByRole("alert").textContent).toBe(messages.invalidMarkdown)
    expect(
      (screen.getByLabelText(messages.output) as HTMLTextAreaElement).value
    ).toBe(original)

    fireEvent.change(screen.getByRole("combobox", { name: messages.format }), {
      target: { value: "tsv" },
    })
    expect(screen.queryByRole("alert")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: messages.load }))
    expect(screen.queryByRole("dialog")).toBeNull()
    expect(output()).toBe("| Item | Quantity |\n| --- | --- |\n| Pen | 2 |")
  })
})
