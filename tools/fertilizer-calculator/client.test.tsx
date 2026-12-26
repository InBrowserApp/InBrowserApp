import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Input } from "./core/amounts"
import Client from "./client"
import m from "./messages/en.json"

const metric = (text: string) => ({ text, us: false })
const us = (text: string) => ({ text, us: true })
const grade = { N: "15", "P₂O₅": "0", "K₂O": "10" }
const lawn = { area: us("3000"), target: us("0.5"), bag: us("10"), grade }
function result(values: Partial<Input> = {}, lang = "en") {
  const { result } = calculate({ ...example, ...values }, lang)
  if (!result) throw Error("Expected an estimate")
  return result
}
test("reports amount to apply separately from whole bags and other nutrients", () => {
  const x = result()
  expect(x.apply[0]).toBe("3 kg")
  expect(x.rate[0]).toBe("15 g/m²")
  expect(x.rows.map((row) => row.total[0])).toEqual(["600 g", "150 g", "300 g"])
  expect(x.rows.map((row) => row.rate[0])).toEqual([
    "3 g/m²",
    "0.75 g/m²",
    "1.5 g/m²",
  ])
  expect(x.purchase?.bags).toBe("2")
  expect(x.purchase?.left[0]).toBe("1 kg")
  expect(result({ basis: "P₂O₅" }).apply[0]).toBe("12 kg")
  expect(result({ basis: "K₂O" }).apply[0]).toBe("6 kg")
  expect(result({ bag: metric("") }).purchase).toBeUndefined()
})
test("keeps exact bag boundaries for US and mixed measurements", () => {
  const x = result(lawn)
  expect(x.apply[1]).toBe("10 lb")
  expect(x.rows[0]?.rate[1]).toBe("0.5 lb/1000 ft²")
  expect(x.rows[2]?.total[1]).toBe("1 lb")
  expect(x.purchase).toEqual({ bags: "1", left: ["0 kg", "0 lb"] })
  expect(result({ ...lawn, bag: metric("4.535924") }).purchase?.bags).toBe("1")
  expect(result({ ...lawn, bag: metric("4.535923") }).purchase?.bags).toBe("2")
  expect(result({ ...lawn, area: us("3000.000001") }).purchase?.bags).toBe("2")
  expect(result({ ...lawn, area: metric("278.70912") }).purchase).toEqual(
    x.purchase
  )
  expect(result({ bag: metric("3") }).purchase?.bags).toBe("1")
  expect(
    result({ area: metric("0.001"), target: metric("0.001") }).apply[0]
  ).toBe("0.000000005 kg")
})
test("uses locale decimals and native digits and rejects incomplete grades", () => {
  expect(result({ ...lawn, target: us("0,5") }, "de").apply[1]).toBe("10 lb")
  expect(result({ target: metric("١٫٥") }, "ar").apply[0]).toBe(
    (1.5).toLocaleString("ar") + " kg"
  )
  for (const text of ["0", "-1", "1,200", "3e-5", "1000000000", "1.3333333"]) {
    expect(calculate({ ...example, area: metric(text) }, "en").invalid).toEqual(
      ["area"]
    )
  }
  expect(
    calculate({ ...example, grade: { ...grade, "K₂O": "" } }, "en").result
  ).toBeUndefined()
  expect(
    calculate({ ...example, grade: { ...grade, N: "" } }, "en").result
  ).toBeUndefined()
})
test("distinguishes trace amounts from a nutrient absent from the label", () => {
  const x = result({
    area: us("0.000001"),
    target: metric("0.000001"),
    grade: { N: "92.90304", "P₂O₅": "0.000001", "K₂O": "0" },
  })
  expect(x.rows[1]?.total[0]).toBe("1E-21 g")
  expect(x.rows[2]?.total[0]).toBe("0 g")
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByRole("textbox", { name: label }), {
    target: { value },
  })
test("changes the nutrient, recovers from invalid percentages and resets", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("radio", { name: "P₂O₅" }))
  expect(screen.getByText("12 kg")).toBeTruthy()
  change("P₂O₅ (%)", "0")
  expect(screen.getByRole("alert").textContent).toBe(m.missing)
  expect(screen.queryByRole("table")).toBeNull()
  change("P₂O₅ (%)", "100")
  expect(screen.getByRole("alert").textContent).toBe(m.sum)
  change("P₂O₅ (%)", "101")
  expect(screen.getByRole("alert").textContent).toBe(m.percentage)
  change("P₂O₅ (%)", "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("3 kg")).toBeTruthy()
  change(m.bag + " (kg)", "-2")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText(m.copy)).toBeNull()
  change(m.bag + " (kg)", "")
  expect(screen.queryByText(m.bags)).toBeNull()
  change(m.area + " (m²)", "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.area + " (m²)", "0.001")
  expect(screen.getByRole("table")).toBeTruthy()
  change(m.target + " (N) (g/m²)", "")
  expect(screen.queryByRole("table")).toBeNull()
})
test("copies the input basis, application and label totals in both systems", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const area = screen.getByRole<HTMLInputElement>("textbox", {
    name: m.area + " (ft²)",
  })
  fireEvent.focus(area)
  expect(area.selectionEnd).toBe(area.value.length)
  change(m.area + " (ft²)", "3000")
  change(m.target + " (N) (lb/1000 ft²)", "0.5")
  change(m.bag + " (lb)", "10")
  change("N (%)", "15")
  change("P₂O₅ (%)", "0")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  const copy = writeText.mock.calls[0]![0]
  expect(copy).toContain("N 15% / P₂O₅ 0% / K₂O 10%")
  expect(copy).toContain("Fertilizer to apply\t10 lb\t≈ 4.535924 kg")
  expect(copy).toContain("N\t1.5 lb / 680.388555 g")
  expect(copy).toContain("Whole bags to buy\t1")
})
