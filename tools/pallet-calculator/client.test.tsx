import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example, fields, type Inputs } from "./core/layout"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const calc = (data: Partial<Inputs>, lang = "en") =>
  calculate({ ...example, ...data }, lang)
test("mixes row orientations and can run rows along either pallet edge", () => {
  for (const deck of [
    { deckLength: "120", deckWidth: "80" },
    { deckLength: "80", deckWidth: "120" },
  ]) {
    expect(calc(deck)).toMatchObject({
      plan: {
        total: 6,
        bands: [
          { rows: 1, across: 2 },
          { rows: 1, across: 4 },
        ],
      },
      layers: 5,
      capacity: 30,
      shipment: { needed: 3, last: 5 },
    })
  }
  expect(calc({ quantity: "60" }).shipment).toEqual({ needed: 2, last: 30 })
  expect(calc({ quantity: "" }).shipment).toBeUndefined()
})
test("keeps exact boundaries in decimal and localized dimensions", () => {
  expect(calc({ height: "0,1", stack: "0,3" }, "de").layers).toBe(3)
  expect(calc({ boxLength: "５０", height: "๒๕" }, "th").capacity).toBe(30)
  expect(calc({ height: "25.001" }).layers).toBe(4)
  expect(calc({ deckLength: "119.999" }).plan?.total).toBeLessThan(6)
})
test("handles missing dimensions, invalid counts and physically impossible layouts", () => {
  for (const key of fields.slice(0, -1))
    expect(calc({ [key]: "" }).message).toBe("empty")
  for (const value of ["-1", "0", "1.0001", "foo", "1e8"])
    expect(calc({ height: value }).errors.has("height")).toBe(true)
  for (const value of ["1.1", "0", "1000000000"])
    expect(calc({ quantity: value }).errors.has("quantity")).toBe(true)
  for (const data of [
    { stack: "20" },
    { boxWidth: "121" },
    { boxLength: "81", boxWidth: "81" },
  ])
    expect(calc(data).message).toBe("noFit")
  expect(
    calc({
      boxLength: "1200",
      boxWidth: "1",
      deckLength: "1200",
      deckWidth: "800",
    }).capacity
  ).toBe(4000)
  expect(calc({ height: "0.001" }).message).toBe("limit")
  expect(calc({ boxWidth: "0.001" }).message).toBe("limit")
})
const client = <Client lang="en" messages={m} />
test("shows a copyable plan and removes stale results on errors and clear", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(client)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("30")
  screen.getByRole("img", { name: m.view })
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]?.[0]).toContain("Pallets needed: 3")
  change(m.quantity, "")
  expect(screen.queryByText(m.last)).toBeNull()
  change(m.stack, "10")
  screen.getByText(m.noFit)
  expect(screen.queryByText(m.copy)).toBeNull()
  change(m.stack, "0")
  screen.getByText(m.invalid)
  change(m.quantity, "-3")
  screen.getByText(m.countError)
  change(m.stack, "125")
  screen.getByText("30")
  screen.getByRole("img", { name: m.view })
  expect(screen.queryByText(m.needed)).toBeNull()
  expect(screen.queryByText(m.last)).toBeNull()
  expect(screen.queryByText(m.invalid)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.empty)
})
test("retains dimensions entered before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(client)
  for (const key of fields)
    fireEvent.change(container.querySelector('input[name="' + key + '"]')!, {
      target: { value: example[key] },
    })
  render(client, { container, hydrate: true })
  screen.getByText("30")
})

test("isolates row arithmetic in right-to-left clipboard text", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]?.[0]).toContain("\u20661 × 2 + 1 × 4\u2069")
})

test("prefers one orientation when rotating some rows adds no capacity", () => {
  const { plan } = calc({ boxLength: "30", boxWidth: "20", deckWidth: "100" })
  expect(plan?.total).toBe(20)
  expect(plan?.bands).toMatchObject([{ rows: 5, across: 4 }])
})
