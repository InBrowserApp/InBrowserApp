import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react"
import { expect, test, afterEach } from "vitest"
import { initial, estimate } from "./core/siding"
import { summary } from "./summary"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("adds gables, deducts openings, then rounds only the final pack count", () => {
  const p = initial("en", true)
  const r = estimate(p, "ft", "en").result!
  expect(
    [r.wall, r.gable, r.opening, r.net, r.order, r.squares, r.packs!].map((n) =>
      n.toNumber()
    )
  ).toEqual([1000, 100, 100, 1000, 1100, 11, 6])
  p.pack = { text: "20.4386688", unit: "m" }
  expect(estimate(p, "m", "en").result!.packs!.toNumber()).toBe(5)
  p.pack.text = "20.4386687999"
  expect(estimate(p, "ft", "en").result!.packs!.toNumber()).toBe(6)
  p.pack.text = ""
  p.waste = "0"
  const metric = estimate(p, "m", "en").result!
  expect(metric.packs).toBeUndefined()
  expect(metric.order.toFixed()).toBe("92.90304")
  expect(summary(metric, "m²", "ar", m).copy).toContain("\u2066")
})
test("does not silently drop incomplete rows or invalid settings", () => {
  const p = initial("fr", true)
  const face = p.faces[0]!
  for (const v of ["", "0", "-1", "1,2", "bad", "1e3", "11111111111111111"]) {
    face.quantity = v
    expect(estimate(p, "m", "fr").errors["0quantity"]).toBe(
      v ? "count" : undefined
    )
  }
  face.quantity = "２"
  for (const v of ["abc", "101", "-1"]) {
    p.waste = v
    expect(estimate(p, "ft", "fr").result).toBeUndefined()
  }
  p.waste = "10,5"
  face.height.text = ""
  expect(estimate(p, "ft", "fr").result).toBeUndefined()
  face.height.text = "10"
  face.width.text = "0"
  expect(estimate(p, "ft", "fr").errors["0width"]).toBe("positive")
  face.width.text = "30"
  p.faces[3]!.quantity = "55"
  expect(estimate(p, "ft", "fr").excess).toBe(true)
  p.faces = p.faces.slice(3)
  expect(estimate(p, "ft", "fr").result).toBeUndefined()
})
test("converts units, validates inputs and focuses newly added rows", async () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("1,100 ft²")).toBeTruthy()
  edit(m.unit, "m")
  expect(screen.getByText("102.1934 m²")).toBeTruthy()
  edit(m.pack + " (m²)", "")
  expect(screen.queryByText(m.packs)).toBeNull()
  edit(m.waste + " (%)", "120")
  expect(screen.getByText(m.percent)).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.add + " · " + m.wall)
  const w = m.wall + " 1 · " + m.width + " (m)"
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText(w))
  )
  expect(screen.getByText(m.incomplete)).toBeTruthy()
  edit(w, "0.01")
  edit(m.wall + " 1 · " + m.height + " (m)", "0.2")
  edit(m.wall + " 1 · " + m.quantity, "2")
  expect(screen.getByRole("status").querySelector("strong")?.textContent).toBe(
    "0.004 m²"
  )
  edit(m.pack + " (m²)", "1")
  expect(screen.getByText(m.packs)).toBeTruthy()
  click(m.remove + " · " + m.wall + " 1")
  expect(screen.queryByText(m.example)).toBeNull()
  click(m.clear)
  click(m.example)
  expect(screen.getByText("1,100 ft²")).toBeTruthy()
  edit(m.opening + " 1 · " + m.quantity, "60")
  expect(screen.getByText(m.excess)).toBeTruthy()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
})
test("accepts Arabic digits with a keyboard decimal point", () => {
  const p = initial("ar", true)
  p.waste = "١٠.٥"
  expect(estimate(p, "ft", "ar").result!.order.toNumber()).toBe(1105)
})

test("preserves a fraction of a square above one pack in the copied order", () => {
  const p = initial("en", true)
  p.faces = p.faces.slice(0, 1)
  p.faces[0]!.width.text = "10.001"
  p.faces[0]!.quantity = "1"
  p.pack.text = "100"
  p.waste = ""
  const result = estimate(p, "ft", "en").result!
  expect(result.packs!.toNumber()).toBe(2)
  const { copy } = summary(result, "ft²", "en", m)
  expect(copy).toContain("1.0001")
  expect(copy).toContain("100.01 ft²")
})
test("focuses the next measurement after deleting a row", async () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(
    screen.getByRole("button", { name: m.remove + " · " + m.wall + " 1" })
  )
  await waitFor(() =>
    expect(document.activeElement).toBe(
      screen.getByLabelText(m.wall + " 1 · " + m.width + " (ft)")
    )
  )
})
