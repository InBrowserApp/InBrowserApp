import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, defaults } from "./core/loss"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const example = {
  flow: "60",
  diameter: "25",
  length: "10",
  roughness: "0.0015",
  density: "998.2",
  viscosity: "1.002",
}
test("solves Colebrook for a turbulent water line", () => {
  const result = calculate(example, defaults, "en").result!
  expect(result.regime).toBe("turbulent")
  if (result.regime !== "turbulent") throw Error()
  const x = 1 / Math.sqrt(result.factor)
  expect(
    x + 2 * Math.log10(0.0015 / (3.7 * 25) + (2.51 * x) / result.re)
  ).toBeCloseTo(0, 12)
  expect(result.pressure).toBeCloseTo(17432.709637, 5)
  expect(result.head).toBeCloseTo(1.78084719, 7)
})
test("agrees with Hagen–Poiseuille and converts US inputs", () => {
  const input = {
    ...example,
    flow: "0.1",
    diameter: "1",
    length: "20",
    roughness: "0",
  }
  const selected = { ...defaults, flow: "US GPM", diameter: "in", length: "ft" }
  const result = calculate(input, selected, "en").result!
  expect(result.regime).toBe("laminar")
  if (result.regime === "laminar")
    expect(result.pressure).toBeCloseTo(
      (128 * 0.001002 * 6.096 * 0.00000630901964) / (Math.PI * 0.0254 ** 4),
      10
    )
  for (const flow of ["0", "-1", "1e10", "1,000", "abc", "1".repeat(19)])
    expect(calculate({ ...example, flow }, defaults, "en").errors.flow).toBe(
      "positive"
    )
  for (const roughness of ["-1", "1.251"])
    expect(
      calculate({ ...example, roughness }, defaults, "en").errors.roughness
    ).toBe("limit")
  expect(
    calculate({ ...example, roughness: "１．２５" }, defaults, "en").result
  ).toBeTruthy()
})
test("withholds transition results and restores the water properties and example", () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText(/17.4327 kPa/)).toBeTruthy()
  change(m.flow, "2.719938")
  expect(screen.getByText("<2300")).toBeTruthy()
  change(m.flow, "4.73033")
  expect(screen.getByText(">4000")).toBeTruthy()
  change(m.flow, "4")
  expect(screen.getByText(m.warning)).toBeTruthy()
  expect(screen.queryByText(/kPa/)).toBeNull()
  change(m.unit.replace("{field}", m.viscosity), "Pa·s")
  change(m.viscosity, "0.0001")
  fireEvent.click(screen.getByText(m.water))
  expect(screen.getByText(m.transition)).toBeTruthy()
  change(m.diameter, "0")
  expect(screen.getByText(m.positive)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.turbulent)).toBeTruthy()
  change(m.flow, "0.000001")
  expect(screen.getByText(m.laminar)).toBeTruthy()
})
test("supports Arabic input and clipboard formatting", async () => {
  const writeText = vi
    .fn<(text: string) => Promise<void>>()
    .mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.flow), { target: { value: "٦٠.٥" } })
  expect(screen.getByText(m.turbulent)).toBeTruthy()
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("\u2066٦٠.٥ L/min\u2069")
  fireEvent.change(screen.getByLabelText(m.flow), { target: { value: "4" } })
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[1]![0]).toContain(m.warning)
  expect(writeText.mock.calls[1]![0]).not.toContain("kPa")
})
