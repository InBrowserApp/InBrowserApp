import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import FancyTextGenerator from "./client"
import { preview } from "./core/fancy"
import m from "./messages/en.json"

afterEach(cleanup)

test("all 62 alphanumerics map back to plain text in every style", () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  const results = preview(chars, "en")
  if (typeof results === "string") throw new Error(results)
  expect(results).toHaveLength(10)
  for (const row of results) expect(row.value.normalize("NFKC")).toBe(chars)
  expect(preview("Mia 24", "en")).toEqual(
    expect.arrayContaining([
      { id: "script", value: "ℳ𝒾𝒶 24" },
      { id: "circled", value: "Ⓜⓘⓐ ②④" },
      { id: "bold", value: "𝐌𝐢𝐚 𝟐𝟒" },
    ])
  )
})
test("preserves accents, keycaps, emoji, spacing and writing systems", () => {
  const suffix = " \n 你好 é e\u0301 1️⃣ 👩‍💻!"
  expect(preview(suffix, "zh-CN")).toBe("unchanged")
  expect(preview("C" + suffix, "en")[2]).toEqual({
    id: "double",
    value: "ℂ" + suffix,
  })
  expect(preview("0123456789", "en")).toHaveLength(6)
  expect(preview("a" + "💛".repeat(279), "en")).toHaveLength(10)
  expect(preview("a".repeat(281), "en")).toBe("long")
  expect(preview("a".repeat(561), "en")).toBe("long")
})
test("clears, restores the sample, and removes stale results for unusable input", () => {
  render(<FancyTextGenerator lang="en" messages={m} />)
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
