import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import OpenApiDiff from "./client"
import messages from "./messages/en.json"
import { sample } from "./sample"

afterEach(cleanup)

describe("OpenAPI diff interaction", () => {
  it("uses a sample pair, filters the changes, and reverses them when swapped", () => {
    render(<OpenApiDiff lang="en" messages={messages} />)
    fireEvent.click(screen.getByRole("button", { name: messages.useSample }))
    fireEvent.click(screen.getByRole("button", { name: messages.compare }))
    expect(document.activeElement).toBe(
      screen.getByRole("heading", { name: messages.results })
    )
    screen.getByText("POST /books")
    fireEvent.click(screen.getByRole("button", { name: "Modified 2" }))
    expect(screen.queryByText("POST /books")).toBeNull()
    const search = screen.getByRole("searchbox")
    fireEvent.change(search, { target: { value: "schemas/book" } })
    screen.getByText("schemas/Book")
    expect(screen.queryByText("info")).toBeNull()
    fireEvent.change(search, { target: { value: "not found" } })
    screen.getByRole("status")
    fireEvent.change(search, { target: { value: "" } })
    fireEvent.click(screen.getByRole("button", { name: messages.swap }))
    expect(
      screen.getByRole<HTMLTextAreaElement>("textbox", {
        name: messages.baseline,
      }).value
    ).toBe(sample.candidate)
    fireEvent.click(screen.getByRole("button", { name: "Added 1" }))
    screen.getByText("GET /featured")
    expect(screen.queryByText("POST /books")).toBeNull()
  })

  it("keeps both inputs when one specification is invalid and lets the user compare again", () => {
    render(<OpenApiDiff lang="en" messages={messages} />)
    const baseline = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.baseline,
    })
    const candidate = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.candidate,
    })
    const compare = screen.getByRole("button", { name: messages.compare })
    fireEvent.change(baseline, { target: { value: "openapi: [" } })
    fireEvent.change(candidate, { target: { value: sample.candidate } })
    fireEvent.click(compare)
    expect(screen.getByRole("alert").textContent).toBe(messages.invalidSyntax)
    expect(baseline.value).toBe("openapi: [")
    expect(candidate.value).toBe(sample.candidate)
    fireEvent.change(baseline, { target: { value: sample.candidate } })
    fireEvent.click(compare)
    screen.getByText(messages.equal)
  })
})
