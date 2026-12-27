import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, changeUnit, initial } from "./core/lens"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("solves for all three signed distances using the same real object", () => {
  const x = initial("en", true)
  for (const key of ["u", "v", "f"] as const) {
    const r = calculate(x, key, "en").result!
    expect(r[key].toString()).toBe(x[key])
    expect(r.mag.toNumber()).toBe(-0.5)
    expect(r.size!.toNumber()).toBe(-2)
  }
  x.f = "−１０"
  x.v = "-7.5"
  for (const key of ["u", "v", "f"] as const) {
    const r = calculate(x, key, "en").result!
    expect(r.f.toNumber()).toBe(-10)
    expect(r.size!.toNumber()).toBe(1)
  }
})
test("distinguishes infinity, negative object distance and zero optical power", () => {
  const x = initial("en", true)
  expect(calculate({ ...x, v: "10" }, "u", "en").special).toBe("far")
  expect(calculate({ ...x, v: "5" }, "u", "en").special).toBe("impossible")
  expect(calculate({ ...x, v: "-30" }, "f", "en").special).toBe("power")
  expect(
    calculate(
      { ...x, f: "9.999999999999", u: "10" },
      "v",
      "en"
    ).result!.v.toFixed()
  ).toBe("99999999999990")
  expect(
    calculate({ ...x, f: "١.٥", u: "٣" }, "v", "ar").result!.v.toNumber()
  ).toBe(3)
  expect(changeUnit({ ...x, f: "", u: "bad" }, "m", "mm", "en")).toMatchObject({
    f: "",
    u: "bad",
    v: "15000",
  })
  for (const f of ["0", "abc", "1e22", "1".repeat(161)]) {
    expect(calculate({ ...x, f }, "v", "en").errors.f).toBe("nonzero")
  }
})
test("keeps results when switching unknowns, handles virtual images and reset", async () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const answer = () => container.querySelector("strong")?.textContent
  expect(answer()).toBe("15 cm")
  expect(screen.getByText(m.real)).toBeTruthy()
  change(m.solve, "u")
  expect(answer()).toBe("30 cm")
  change(m.unit, "mm")
  expect(answer()).toBe("300 mm")
  change(m.v + " (v, mm)", "50")
  expect(screen.getByText(m.impossible)).toBeTruthy()
  change(m.v + " (v, mm)", "150")
  change(m.solve, "v")
  change(m.u + " (u, mm)", "50")
  expect(answer()).toBe("-100 mm")
  expect(screen.getByText(m.virtual)).toBeTruthy()
  expect(container.querySelector("figure")).toBeTruthy()
  change(m.f + " (f, mm)", "-100")
  expect(answer()).toBe("-33.333333 mm")
  change(m.height + " (mm)", "")
  expect(screen.queryByText(m.size)).toBeNull()
  change(m.f + " (f, mm)", "50")
  expect(screen.getByText(m.focus)).toBeTruthy()
  expect(container.querySelector("figure")).toBeNull()
  change(m.f + " (f, mm)", "49.999")
  expect(container.querySelector("figure")).toBeNull()
  change(m.u + " (u, mm)", "-1")
  expect(screen.getByText(m.positive)).toBeTruthy()
  change(m.solve, "f")
  expect(answer()).toBeUndefined()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText(m.f + " (f, cm)"))
  )
  expect(answer()).toBe("15 cm")
})
test("keeps nearby distances distinct through unit and unknown changes", () => {
  const x = { ...initial("de", true), f: "10,000000000000000000001", u: "10" }
  const mm = changeUnit(x, "cm", "mm", "de")
  expect(mm.f).toBe("100,00000000000000000001")
  expect(calculate(mm, "v", "de").result!.v.isNegative()).toBe(true)
  expect(changeUnit(mm, "mm", "cm", "de")).toEqual(x)
  const { container } = render(<Client lang="en" messages={m} />)
  const u = screen.getByLabelText(m.u + " (u, cm)")
  fireEvent.change(u, { target: { value: "1" } })
  expect(container.querySelector("figure")).toBeNull()
  fireEvent.change(u, { target: { value: "1000000000000000" } })
  fireEvent.change(screen.getByLabelText(m.solve), { target: { value: "u" } })
  expect(container.querySelector("strong")?.textContent).toBe(
    "1000000000000000 cm"
  )
})
