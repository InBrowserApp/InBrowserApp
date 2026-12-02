import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function cell(view: "table" | "map", index: number, value: string) {
  return within(screen.getByRole("table", { name: messages[view] })).getByRole(
    "button",
    {
      name: `Row ${index}, output ${value === "X" ? messages.dontCare : value}`,
    }
  )
}

function result() {
  return screen.getByRole("status").textContent
}

test("synchronizes output edits from both views and keeps tables for each size", () => {
  render(<Client messages={messages} />)
  expect(result()).toBe("F = B'D' + BD")
  fireEvent.click(cell("map", 0, "1"))
  expect(cell("table", 0, "X")).toBeTruthy()
  fireEvent.click(cell("table", 0, "X"))
  expect(cell("map", 0, "0")).toBeTruthy()

  fireEvent.click(screen.getByRole("radio", { name: "2" }))
  expect(result()).toBe("F = A'B + AB'")
  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  expect(result()).toBe("F = 0")
  expect(screen.queryByText(messages.groups)).toBeNull()
  fireEvent.click(screen.getByRole("radio", { name: "4" }))
  expect(cell("map", 0, "0")).toBeTruthy()
  fireEvent.click(screen.getByRole("radio", { name: "2" }))
  expect(result()).toBe("F = 0")
  fireEvent.click(screen.getByRole("button", { name: messages.undo }))
  expect(result()).toBe("F = A'B + AB'")
  expect(screen.getByRole("button", { name: messages.undo })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(result()).toBe("F = A'B + AB'")
  fireEvent.click(screen.getByRole("button", { name: messages.undo }))
  expect(result()).toBe("F = 0")
})

test("selects highlighted groups and copies the exact POS expression", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Client messages={messages} />)
  expect(cell("map", 0, "1").getAttribute("data-highlighted")).toBe("true")
  const other = screen.getByRole("button", { name: "Highlight group BD" })
  fireEvent.click(other)
  expect(other.getAttribute("aria-pressed")).toBe("true")
  expect(screen.getByText(messages.groupRows).textContent).toContain(
    "5, 7, 13, 15"
  )
  expect(cell("map", 5, "1").getAttribute("data-highlighted")).toBe("true")
  expect(cell("map", 0, "1").getAttribute("data-highlighted")).toBeNull()

  fireEvent.click(screen.getByRole("radio", { name: "POS" }))
  expect(result()).toBe("F = (B + D')(B' + D)")
  fireEvent.click(screen.getByRole("button", { name: messages.copy }))
  await waitFor(() => expect(write).toHaveBeenCalledWith("(B + D')(B' + D)"))
  expect(
    await screen.findByRole("button", { name: messages.copied })
  ).toBeTruthy()
})
