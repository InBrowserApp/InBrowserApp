import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import FancyTextGenerator from "./client"
import { preview } from "./core/fancy"
import m from "./messages/en.json"

afterEach(cleanup)

test("all 62 alphanumerics map back to plain text in every style", () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  const results = preview(chars)
  if (typeof results === "string") throw new Error(results)
  expect(results).toHaveLength(10)
  for (const row of results) expect(row.value.normalize("NFKC")).toBe(chars)
  expect(preview("Mia 24")).toEqual(
    expect.arrayContaining([
      { id: "script", value: "ℳ𝒾𝒶 24" },
      { id: "circled", value: "Ⓜⓘⓐ ②④" },
      { id: "bold", value: "𝐌𝐢𝐚 𝟐𝟒" },
    ])
  )
})
test("preserves accents, keycaps, emoji, spacing and writing systems", () => {
  const suffix = " \n 你好 é e\u0301 1️⃣ 👩‍💻!"
  expect(preview(suffix)).toBe("unchanged")
  expect(preview("C" + suffix)).toContainEqual({
    id: "double",
    value: "ℂ" + suffix,
  })
  expect(preview("0123456789")).toHaveLength(6)
  expect(preview("a" + "💛".repeat(279))).toHaveLength(10)
  expect(preview("a".repeat(281))).toBe("long")
  expect(preview("a".repeat(561))).toBe("long")
})
test("clears, restores the sample, and removes stale results for unusable input", () => {
  render(<FancyTextGenerator messages={m} />)
  const box = screen.getByRole("textbox")
  screen.getByRole("button", { name: "Copy Bold" })
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(box)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("𝐌𝐢𝐚 𝟐𝟒")
  fireEvent.change(box, { target: { value: "中文" } })
  screen.getByText(m.unchanged)
  fireEvent.change(box, { target: { value: "a".repeat(281) } })
  screen.getByText(m.long)
  expect(screen.queryByRole("region")).toBeNull()
})

test("protects mixed input without a grapheme segmenter", async () => {
  vi.resetModules()
  vi.stubGlobal("Intl", { ...Intl, Segmenter: undefined })
  try {
    const { preview } = await import("./core/fancy")
    expect(preview("Mia 24")).toHaveLength(10)
    expect(preview("a1️⃣")).toBe("unsupported")
  } finally {
    vi.unstubAllGlobals()
  }
})
