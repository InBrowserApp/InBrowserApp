/* @vitest-environment jsdom */
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import SitemapCompare from "./client"
import m from "./messages/en.json"

function setXml(side: "Before" | "After", value: string) {
  fireEvent.change(screen.getByRole("textbox", { name: side }), {
    target: { value },
  })
}

function compare() {
  fireEvent.click(screen.getByRole("button", { name: m.compare }))
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("Sitemap comparison tool", () => {
  it("shows group counts, duplicates per capture and filtered copy", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<SitemapCompare messages={m} lang="en" />)
    fireEvent.click(screen.getByRole("button", { name: m.example }))
    expect(screen.getByRole("heading", { name: m.results })).toBe(
      document.activeElement
    )
    expect(screen.getByText("https://shop.example/categories/")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Removed 1" }))
    expect(screen.getByText("https://shop.example/offers/spring/")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Duplicates 1" }))
    expect(screen.getByRole("listitem").textContent).toContain(
      "Before 1After 2"
    )
    fireEvent.click(screen.getByRole("button", { name: "In both 2" }))
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: " GUIDES " },
    })
    fireEvent.click(screen.getByRole("button", { name: m.copy }))
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith("https://shop.example/guides/")
    )
    expect(screen.getByText(m.copied)).toBeTruthy()
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "nonexistent" },
    })
    expect(screen.getByRole("status").textContent).toBe(m.noMatches)
  })

  it("lets users correct malformed XML and compare matching index files", () => {
    render(<SitemapCompare messages={m} lang="en" />)
    setXml("Before", "<sitemapindex/>")
    setXml("After", "<urlset><url></urlset>")
    compare()
    expect(screen.getByRole("alert").textContent).toBe(m.invalidXml)
    setXml("After", "<urlset/>")
    compare()
    expect(screen.getByRole("alert").textContent).toBe(m.mixedTypes)
    setXml("After", "<sitemapindex/>")
    compare()
    expect(screen.queryByRole("alert")).toBeNull()
    expect(screen.getByText(m.indexes)).toBeTruthy()
    expect(screen.getByRole("status").textContent).toBe(m.same)
  })

  it("pauses compare during reads and keeps newer edits when a read finishes", async () => {
    const { container } = render(<SitemapCompare messages={m} lang="en" />)
    let finish!: (text: string) => void
    const read = new Promise<string>((resolve) => {
      finish = resolve
    })
    const input =
      container.querySelector<HTMLInputElement>('input[type="file"]')!
    fireEvent.change(input, { target: { files: [{ text: () => read }] } })
    expect(screen.queryByRole("button", { name: m.example })).toBeNull()
    setXml("After", "<urlset/>")
    expect(
      (screen.getByRole("button", { name: m.compare }) as HTMLButtonElement)
        .disabled
    ).toBe(true)
    setXml("Before", "<urlset/>")
    await act(async () => finish("<sitemapindex/>"))
    compare()
    expect(screen.getByText(m.pages)).toBeTruthy()
    expect(screen.getByText(m.same)).toBeTruthy()
  })

  it("preserves pasted input on read errors and accepts replacement files", async () => {
    const { container } = render(<SitemapCompare messages={m} lang="en" />)
    setXml("Before", "<urlset/>")
    setXml("After", "<urlset/>")
    const input =
      container.querySelector<HTMLInputElement>('input[type="file"]')!
    fireEvent.change(input, {
      target: {
        files: [{ text: () => Promise.reject(new Error("unreadable")) }],
      },
    })
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toBe(m.readError)
    )
    expect(
      (screen.getByRole("textbox", { name: "Before" }) as HTMLTextAreaElement)
        .value
    ).toBe("<urlset/>")
    const xml =
      "<urlset><url><loc>https://example.com/removed</loc></url></urlset>"
    fireEvent.change(input, { target: { files: [{ text: async () => xml }] } })
    await waitFor(() =>
      expect(
        (screen.getByRole("textbox", { name: "Before" }) as HTMLTextAreaElement)
          .value
      ).toBe(xml)
    )
    compare()
    expect(
      within(screen.getByRole("listitem")).getByText(
        "https://example.com/removed"
      )
    ).toBeTruthy()
  })
})
