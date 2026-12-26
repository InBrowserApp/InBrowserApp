import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import DartsScorer from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  sessionStorage.clear()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (value: string) =>
  fireEvent.change(screen.getByPlaceholderText("0–180"), { target: { value } })
const visit = (value: string) => {
  fill(value)
  click(m.score)
}
it("keeps busts, checkout confirmation, undo and new legs distinct", () => {
  render(<DartsScorer messages={m} />)
  click("301")
  click(m.solo)
  fill("179")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  visit("180")
  visit("89")
  expect(screen.getByText("D16")).toBeTruthy()
  visit("31")
  expect(screen.getByText("32")).toBeTruthy()
  fill("32")
  expect(screen.getByText(m.confirm)).toBeTruthy()
  click(m.bust)
  fill("32")
  click(m.finish)
  expect(screen.getByText(m.winner)).toBeTruthy()
  click(m.reset)
  click(m.restore)
  click(m.undo)
  expect(screen.getByText("D16")).toBeTruthy()
})
it("restores the next player, name and scores in this tab", () => {
  const view = render(<DartsScorer messages={m} />)
  fireEvent.change(screen.getByPlaceholderText("Player 2"), {
    target: { value: "Mika" },
  })
  visit("٨٥")
  view.unmount()
  render(<DartsScorer messages={m} />)
  expect(screen.getByRole("status").textContent).toContain("Mika")
  expect(screen.getByText("416")).toBeTruthy()
})
it("keeps scoring without tab storage", () => {
  vi.stubGlobal("sessionStorage", undefined)
  render(<DartsScorer messages={m} />)
  visit("１８０")
  expect(screen.getByRole("alert").textContent).toBe(m.storage)
  expect(screen.getByText("321")).toBeTruthy()
})

it("announces solo busts and preserves drafts and undo reset through setup", () => {
  render(<DartsScorer messages={m} />)
  click(m.solo)
  visit("0")
  expect(screen.getByRole("status").textContent).toContain("#1")
  click(m.bust)
  expect(screen.getByRole("status").textContent).toContain("#2")
  expect(screen.getByRole("status").textContent).toContain(m.bust)
  click(m.reset)
  fill("85")
  click("501")
  click(m.solo)
  expect(screen.getByDisplayValue("85")).toBeTruthy()
  click(m.restore)
  expect(screen.getAllByRole("listitem")).toHaveLength(2)
})
