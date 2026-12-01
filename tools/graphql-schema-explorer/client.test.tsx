import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import GraphqlSchemaExplorer from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

describe("GraphQL explorer interactions", () => {
  it("opens a sample, follows a field type, and searches the schema", () => {
    render(<GraphqlSchemaExplorer messages={messages} />)
    fireEvent.click(screen.getByRole("button", { name: messages.useSample }))
    const query = screen.getByRole("region", { name: "Query" })
    within(query).getByText("= 20")
    fireEvent.click(within(query).getByRole("button", { name: "Book" }))
    const book = screen.getByRole("region", { name: "Book" })
    expect(document.activeElement).toBe(book)
    within(book).getByText("Use id instead.")
    const search = screen.getByRole("searchbox")
    fireEvent.change(search, { target: { value: "sunset" } })
    fireEvent.click(screen.getByRole("button", { name: "@sunset" }))
    screen.getByText("FIELD_DEFINITION")
    fireEvent.change(search, { target: { value: "unknown field" } })
    expect(screen.getByRole("status").textContent).toEqual(messages.noMatches)
  })

  it("preserves malformed SDL and accepts a correction", () => {
    render(<GraphqlSchemaExplorer messages={messages} />)
    const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.source,
    })
    fireEvent.change(input, { target: { value: "type Query {" } })
    fireEvent.click(screen.getByRole("button", { name: messages.explore }))
    expect(screen.getByRole("alert").textContent).toContain(messages.invalidSDL)
    expect(input.value).toBe("type Query {")
    fireEvent.change(input, {
      target: { value: "type Query { ping: String }" },
    })
    fireEvent.click(screen.getByRole("button", { name: messages.explore }))
    screen.getByRole("region", { name: "Query" })
    fireEvent.click(screen.getByRole("button", { name: messages.editSource }))
    const editor = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.source,
    })
    expect(editor.value).toContain("ping")
    expect(document.activeElement).toBe(editor)
  })
})
