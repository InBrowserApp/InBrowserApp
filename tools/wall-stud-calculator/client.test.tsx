import { expect, test } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { example, estimate } from "./core/studs"
import m from "./messages/en.json"
import Client from "./client"

test("rounds each wall independently but applies waste only once", () => {
  const plan = example("m", "fr")
  plan.extra = "1"
  plan.price = "４，７５"
  const result = estimate(plan, "m", "fr").result!
  expect(result.counts.map(String)).toEqual(["15", "11"])
  expect(result.buy.toString()).toBe("29")
  expect(result.cost?.toString()).toBe("137.75")
  plan.walls[0]!.length = "4,800000000000001"
  expect(estimate(plan, "m", "fr").result!.counts[0]!.toString()).toBe("16")
  for (const lang of ["ar", "th"])
    expect(estimate(example("m", lang), "m", lang).result?.buy.toString()).toBe(
      "25"
    )
})
test("checks every field and handles optional blanks and zeros", () => {
  const p = example("ft", "en")
  p.waste = ""
  p.price = "0"
  expect(estimate(p, "ft", "en").result?.cost?.isZero()).toBe(true)
  Object.assign(p, { spacing: "0", extra: "1.5", waste: "-1", price: "1e4" })
  p.walls[0]!.length = "bad"
  expect(estimate(p, "ft", "en").errors).toEqual({
    spacing: "positive",
    extra: "integer",
    waste: "negative",
    price: "negative",
    wall0: "positive",
  })
})
test("edits the takeoff and retains separate plans across units", async () => {
  render(<Client lang="en" messages={m} />)
  const field = (i: number) => screen.getAllByRole("textbox")[i]!
  const set = (i: number, value: string) =>
    fireEvent.change(field(i), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const unit = (value: string) =>
    fireEvent.change(screen.getByRole("combobox"), { target: { value } })
  expect(screen.getByText("24")).toBeTruthy()
  set(0, "12")
  set(1, "11")
  set(3, "1")
  set(4, "0")
  set(5, "2")
  expect(screen.getByText("60")).toBeTruthy()
  unit("m")
  expect(screen.getByText("25")).toBeTruthy()
  unit("ft")
  expect(screen.getByText("60")).toBeTruthy()
  click(m.add)
  expect(screen.getByText(m.missing)).toBeTruthy()
  set(3, "-1")
  expect(screen.getByText(m.positive)).toBeTruthy()
  click(m.remove + " 3")
  click(m.remove + " 1")
  expect(screen.getByText("32")).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.missing)).toBeTruthy()
  set(0, "  ")
  click(m.example)
  expect(screen.getByText("24")).toBeTruthy()
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
  expect(document.activeElement).toBe(field(0))
})
test("starts with metric inputs in French", () => {
  const { container } = render(<Client lang="fr" messages={m} />)
  expect(container.querySelector("select")?.value).toBe("m")
})
