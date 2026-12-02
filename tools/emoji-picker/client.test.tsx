import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, test, vi } from "vitest"

import EmojiPicker from "./client"
import type { CatalogEmoji } from "./core/emoji"
import messages from "./messages/en.json"

const catalog: CatalogEmoji[] = [
  { glyph: "😀", name: "grinning face", group: "smileys", keywords: ["happy"] },
  { glyph: "❤️", name: "red heart", group: "smileys", keywords: ["love"] },
  { glyph: "🐈", name: "cat", group: "animals", keywords: ["pet"] },
  {
    glyph: "👍",
    name: "thumbs up",
    group: "people",
    keywords: ["yes"],
    variants: ["👍🏽"],
  },
]

function mountPicker() {
  return render(
    <EmojiPicker language="en" catalog={catalog} messages={messages} />
  )
}

function searchFor(query: string) {
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: query } })
}

function choose(name: string) {
  return screen.getByRole("button", { name })
}

describe("Emoji Copy & Paste", () => {
  afterEach(() => {
    cleanup()
    localStorage.clear()
    vi.restoreAllMocks()
  })

  test("browses categories, searches across the catalog, and clears an empty search", () => {
    mountPicker()
    fireEvent.click(choose(messages.groups.animals))
    expect(choose("cat").textContent).toBe("🐈")

    searchFor("love")
    expect(choose("red heart").textContent).toBe("❤️")

    searchFor("nothing here")
    expect(screen.getByText(messages.noResults)).toBeTruthy()
    fireEvent.click(choose(messages.clearSearch))
    expect(document.activeElement).toBe(screen.getByRole("searchbox"))
    expect(choose("cat")).toBeTruthy()
  })

  test("copies a chosen variant and keeps the exact glyph in recent history", async () => {
    const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
    const { unmount } = mountPicker()
    fireEvent.click(choose(messages.groups.recent))
    expect(screen.getByText(messages.noRecent)).toBeTruthy()

    fireEvent.click(choose(messages.groups.people))
    fireEvent.change(
      screen.getByRole("combobox", { name: messages.skinTone }),
      { target: { value: "3" } }
    )
    fireEvent.click(choose("thumbs up (Medium)"))

    expect(write).toHaveBeenCalledExactlyOnceWith("👍🏽")
    await screen.findByText("👍🏽 copied to clipboard")

    unmount()
    mountPicker()
    fireEvent.click(choose(messages.groups.recent))
    expect(choose("thumbs up (Medium)").textContent).toBe("👍🏽")
    searchFor("❤")
    expect(choose("red heart").textContent).toBe("❤️")
  })

  test("offers the original glyph for manual copying if clipboard access fails", async () => {
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(
      new Error("Denied")
    )
    mountPicker()
    fireEvent.click(choose("red heart"))
    const fallback = await screen.findByRole<HTMLInputElement>("textbox", {
      name: messages.copyFailed,
    })
    expect(fallback.value).toBe("❤️")
    fallback.focus()
    expect(fallback.selectionEnd).toBe(fallback.value.length)
  })

  test("focuses the first result on search submit and moves focus with arrow keys", async () => {
    mountPicker()
    fireEvent.submit(screen.getByRole("search"))
    const first = choose("grinning face")
    const second = choose("red heart")
    expect(document.activeElement).toBe(first)
    fireEvent.keyDown(first, { key: "ArrowRight" })
    await waitFor(() => expect(document.activeElement).toBe(second))
    expect(second.tabIndex).toBe(0)
  })
})
