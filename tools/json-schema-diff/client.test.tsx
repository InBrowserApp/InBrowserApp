import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import JsonSchemaDiff from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

function fill(side: "Before" | "After", value: string) {
  fireEvent.change(screen.getByRole("textbox", { name: side }), {
    target: { value },
  })
}

function compare() {
  fireEvent.click(screen.getByRole("button", { name: m.compare }))
}

describe("JSON Schema Diff UI", () => {
  it("loads a working example and filters changes by kind and pointer", () => {
    render(<JsonSchemaDiff messages={m} lang="en" />)
    fireEvent.click(screen.getByRole("button", { name: m.example }))
    expect(screen.getByRole("heading", { name: m.results })).toBe(
      document.activeElement
    )
    expect(screen.getAllByRole("listitem")).toHaveLength(3)
    fireEvent.click(
      screen.getByRole("button", { name: "Required properties 1" })
    )
    expect(
      within(screen.getByRole("listitem")).getByText('"name"')
    ).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Types 1" }))
    expect(screen.getByText("/properties/id/type")).toBeTruthy()
    expect(screen.getByText('"integer"')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Enum values 1" }))
    expect(screen.getByText('"archived"')).toBeTruthy()
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "type" },
    })
    expect(screen.getByRole("status").textContent).toBe(m.noMatches)
    expect(screen.queryByRole("button", { name: "Other changes 0" })).toBeNull()
  })

  it("preserves input and allows correction after invalid versions", () => {
    render(<JsonSchemaDiff messages={m} lang="en" />)
    fill("Before", "{bad json")
    fill("After", "[]")
    compare()
    expect(
      screen.getAllByRole("alert").map((alert) => alert.textContent)
    ).toEqual([m.invalidJson, m.invalidSchema])
    fill("Before", "{}")
    fill("After", "{}")
    compare()
    expect(screen.queryByRole("alert")).toBeNull()
    expect(screen.getByRole("status").textContent).toBe(m.same)
    fill("After", "false")
    compare()
    expect(screen.getByText(m.object)).toBeTruthy()
    expect(screen.getByText("false", { selector: "code" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Types 0" }))
    expect(screen.getByRole("status").textContent).toBe(m.none)
    fireEvent.click(screen.getByRole("button", { name: "Other changes 1" }))
    expect(screen.getByText(m.object)).toBeTruthy()
  })

  it("imports local files and keeps a valid draft on read errors", async () => {
    const { container } = render(<JsonSchemaDiff messages={m} lang="en" />)
    fill("Before", '{"enum":["old"]}')
    const input =
      container.querySelectorAll<HTMLInputElement>('input[type="file"]')[1]!
    fireEvent.change(input, {
      target: {
        files: [{ text: () => Promise.reject(new Error("unreadable")) }],
      },
    })
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toBe(m.readError)
    )
    fireEvent.change(input, { target: { files: [{ text: async () => "{}" }] } })
    await waitFor(() => expect(screen.queryByRole("alert")).toBeNull())
    compare()
    expect(screen.getByText(m.unspecified)).toBeTruthy()
  })

  it("paginates large comparisons", () => {
    render(<JsonSchemaDiff messages={m} lang="en" />)
    const properties = (type: string) =>
      Object.fromEntries(
        Array.from({ length: 51 }, (_, index) => [`f${index}`, { type }])
      )
    fill("Before", JSON.stringify({ properties: properties("integer") }))
    fill("After", JSON.stringify({ properties: properties("string") }))
    compare()
    expect(screen.getAllByRole("listitem")).toHaveLength(50)
    fireEvent.click(screen.getByRole("button", { name: m.showMore }))
    expect(screen.getAllByRole("listitem")).toHaveLength(51)
  })
})
