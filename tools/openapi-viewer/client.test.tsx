import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import OpenApiViewer from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

describe("OpenAPI documentation viewer", () => {
  it("opens the sample, follows an array item reference, and searches by method and path", () => {
    render(<OpenApiViewer messages={messages} />)
    fireEvent.click(screen.getByRole("button", { name: messages.useSample }))
    screen.getByRole("heading", { name: "Bookshop API" })
    const endpoint = screen.getByRole("region", {
      name: "GET /books",
      exact: true,
    })
    fireEvent.click(
      within(endpoint).getByRole("button", { name: "Book", hidden: true })
    )
    screen.getByRole("heading", { name: "Book", exact: true })
    const search = screen.getByRole("searchbox")
    fireEvent.change(search, { target: { value: "get id" } })
    expect(screen.queryByRole("button", { name: /list books/i })).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: /GET \/books\/\{id\}/ }))
    screen.getByText("The book's catalog ID.")
    fireEvent.change(search, { target: { value: "no such route" } })
    expect(screen.getByRole("status").textContent).toBe(messages.noMatches)
  })

  it("preserves source for an edit and recovers after an invalid paste", () => {
    render(<OpenApiViewer messages={messages} />)
    fireEvent.click(screen.getByRole("button", { name: messages.useSample }))
    fireEvent.click(screen.getByRole("button", { name: messages.editSource }))
    const source = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.source,
    })
    expect(source.value).toContain("Bookshop API")
    expect(document.activeElement).toBe(source)
    fireEvent.change(source, { target: { value: "openapi: [" } })
    fireEvent.click(screen.getByRole("button", { name: messages.view }))
    expect(screen.getByRole("alert").textContent).toBe(messages.invalidSyntax)
    expect(source.value).toBe("openapi: [")
    fireEvent.change(source, {
      target: {
        value: '{"openapi":"3.1.0","info":{"title":"New API","version":"1"}}',
      },
    })
    fireEvent.click(screen.getByRole("button", { name: messages.view }))
    screen.getByRole("heading", { name: "New API" })
    screen.getByText(messages.emptyDocument)
  })

  it("opens a local file and keeps recursive schema anchors readable", async () => {
    const { container } = render(<OpenApiViewer messages={messages} />)
    const file = new File(
      [
        `openapi: 3.1.0
info: { title: Events, version: '1' }
webhooks:
  onBook:
    post:
      responses:
        '200': { $ref: './responses.yaml' }
        '201': { description: Created }
components:
  schemas:
    Recursive: &recursive
      type: object
      properties:
        child: *recursive`,
      ],
      "events.yml"
    )
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
    await screen.findByText("events.yml")
    screen.getByRole("heading", { name: messages.webhooks })
    screen.getByText("Created", { exact: false })
    screen.getByText("./responses.yaml")
    fireEvent.click(screen.getByRole("button", { name: "Recursive" }))
    await waitFor(() =>
      expect(
        screen.getByRole("region", { name: "Recursive" }).textContent
      ).toContain("child: *ref_0")
    )
  })
})
