import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Input } from "./core/estimate"
import Client from "./client"
import m from "./messages/en.json"

const meters = (text: string) => ({ text, unit: "m" as const })
const mm = (text: string) => ({ text, unit: "mm" as const })
function layouts(values: Partial<Input> = {}, lang = "en") {
  const { plans } = calculate({ ...example, ...values }, lang)
  if (!plans) throw Error("Missing layouts")
  return plans
}

test("compares equal linear totals with different whole board orders", () => {
  const [along, across] = layouts({ price: "30" })
  expect(along).toMatchObject({
    order: "24",
    cost: "720",
    rows: "21",
    edge: ["120 mm", "4.724409 in"],
    minimum: "21",
    total: ["84 m", "275.590551 ft"],
    base: "21",
    spares: "3",
    joints: false,
  })
  expect(across).toMatchObject({
    order: "31",
    cost: "930",
    rows: "28",
    edge: ["112.5 mm", "4.429134 in"],
    minimum: "21",
    total: along.total,
    base: "28",
    spares: "3",
  })
  const strips = along.strips!
  expect(strips).toHaveLength(21)
  expect(strips[0]).toEqual({ offset: 0, width: 0.04, outer: true })
  expect(strips[1]?.offset).toBeCloseTo(125 / 3000)
  expect(strips.at(-1)?.offset).toBeCloseTo(0.96)
})
test("counts only inside gaps at exact fits and splits edge cuts symmetrically", () => {
  const fit = layouts({ width: meters("0.285") })[0]
  expect(fit.rows).toBe("2")
  expect(fit.edge[0]).toBe("140 mm")
  const over = layouts({ width: meters("0.285001") })[0]
  expect(over.rows).toBe("3")
  expect(over.edge[0]).toBe("67.5005 mm")
  const single = layouts({
    width: meters("0.1"),
    gap: mm("0"),
    extra: "0",
    price: "5.005",
  })[0]
  expect(single).toMatchObject({
    rows: "1",
    edge: ["100 mm", "3.937008 in"],
    order: "1",
    cost: "5.01",
    spares: "0",
  })
  expect(layouts({ width: meters("0.000001") })[0].edge[0]).toBe("0.001 mm")
})
test("preserves unit and decimal precision near stock length and allowance boundaries", () => {
  const values = {
    length: { unit: "ft", text: "12" },
    stock: meters("3.6576"),
    face: { unit: "in", text: "5.5" },
    gap: mm("0"),
    width: meters("1.397"),
    extra: "10",
  } as const
  expect(layouts(values)[0]).toMatchObject({
    pieces: "1",
    rows: "10",
    spares: "1",
    order: "11",
    joints: false,
  })
  expect(
    layouts({ ...values, stock: meters("3.657599"), extra: "10.000001" })[0]
  ).toMatchObject({ pieces: "2", base: "20", spares: "3", joints: true })
  expect(layouts({ price: "12,5", stock: meters("3,6") }, "de")[0].cost).toBe(
    "587,5"
  )
  expect(layouts({ gap: mm("٠"), face: mm("١٥٠") }, "ar")[0].rows).toBe(
    (20).toLocaleString("ar")
  )
  const big = layouts({
    width: meters("999999"),
    length: meters("999999"),
    stock: meters("0.000001"),
    face: mm("0.000001"),
    gap: mm("0"),
    extra: "0",
  })[0]
  expect(big.strips).toBeUndefined()
  expect(big.order).toBe(String(999999000000000n * 999999000000n))
})
test("rejects invalid decimals and negative or excessive gaps", () => {
  for (const text of [
    "-1",
    "1e3",
    "0",
    "2/3",
    "1.1234567",
    "1000000",
    "2,000",
  ]) {
    expect(
      calculate({ ...example, stock: meters(text) }, "en").invalid
    ).toEqual(["stock"])
  }
  expect(calculate({ ...example, gap: mm("140") }, "en").wide).toBe(true)
  expect(
    calculate({ ...example, gap: mm("-1"), extra: "-2", price: "bad" }, "en")
      .invalid
  ).toEqual(["gap", "extra", "price"])
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("updates paired measurements, marks joints, copies the cost comparison and resets", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  expect(screen.queryByText(m.cost)).toBeNull()
  const length = screen.getByLabelText<HTMLInputElement>(m.length + " (ft)")
  fireEvent.focus(length)
  expect(length.selectionEnd).toBe(length.value.length)
  change(m.stock + " (ft)", "10")
  expect(screen.getByLabelText(m.stock + " (m)")).toHaveProperty(
    "value",
    "3.048"
  )
  expect(screen.getAllByText(m.joints)).toHaveLength(1)
  change(m.price, "12.5")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  const rows = writeText.mock.calls[0]![0].split("\n")
  expect(rows[1]).toBe("Boards to buy\t47\t31")
  expect(rows[2]).toBe("Board cost\t587.5\t387.5")
  change(m.face + " (mm)", "10")
  expect(document.querySelectorAll("table rect")).toHaveLength(0)
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.queryByText(m.joints)).toBeNull()
  expect(document.querySelectorAll("table rect")).toHaveLength(49)
})
test("keeps bad input available for correction and hides stale results", () => {
  render(<Client lang="en" messages={m} />)
  change(m.gap + " (mm)", "140")
  expect(screen.getByRole("alert").textContent).toBe(m.wide)
  change(m.gap + " (mm)", "-5")
  expect(screen.getByRole("alert").textContent).toBe(m.nonnegative)
  change(m.gap + " (mm)", "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(screen.queryByRole("table")).toBeNull()
  change(m.gap + " (in)", "0.1875")
  change(m.length + " (m)", "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  change(m.length + " (m)", "4")
  change(m.price, "-1")
  expect(screen.getByLabelText(m.price)).toHaveProperty("value", "-1")
  expect(screen.queryByText(m.copy)).toBeNull()
  change(m.price, "0")
  expect(screen.getByText(m.cost)).toBeTruthy()
})
test("distinguishes a retyped approximate conversion from an exact stock fit", () => {
  render(<Client lang="en" messages={m} />)
  const feet = screen.getByLabelText<HTMLInputElement>(m.length + " (ft)")
  expect(feet.value).toBe("13.12336")
  const length = screen.getByRole("group", { name: m.length })
  expect(length.textContent).toContain("≈")
  change(m.length + " (ft)", "")
  change(m.length + " (ft)", "13.12336")
  expect(length.textContent).toContain("13.12336 ft = 4.000000128 m")
  expect(screen.getByText(m.joints)).toBeTruthy()
  expect(screen.getByText("47")).toBeTruthy()
  change(m.length + " (ft)", "12")
  expect(length.textContent).not.toContain("≈")
  expect(screen.queryByText(m.joints)).toBeNull()
})
