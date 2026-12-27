import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { estimate, example, type Values } from "./bias"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const plan = (changes: Partial<Values>, mode: "square" | "yield" = "square") =>
  estimate(mode, { ...example("cm", "en"), ...changes }, "en")

test("allows for both seams and recovers the target after whole-unit rounding", () => {
  const result = plan({})
  expect(result.side).toBe(30)
  expect(result.minimum).toBeCloseTo(Math.sqrt(800) + 1.2)
  expect(result.tape).toBeCloseTo(186.624)
  expect(plan({ target: "100", strip: "1", loss: "0", seam: "0" }).side).toBe(
    10
  )
  expect(
    plan({ target: "100.001", strip: "1", loss: "0", seam: "0" }).side
  ).toBe(11)
  expect(plan({ target: "1" }).message).toBe("small")
})
test("calculates from net area, accounting for loss only once", () => {
  const result = plan({}, "yield")
  expect(result.raw).toBeCloseTo(279.36)
  expect(result.tape).toBeCloseTo(251.424)
  expect(plan({ length: "6" }, "yield").message).toBe("narrow")
  expect(plan({ width: "1" }, "yield").message).toBe("narrow")
  expect(estimate("yield", example("in", "de"), "de").raw).toBe(205.625)
})
test("requires two diagonal bands for an offset tube seam", () => {
  expect(plan({ target: "20" }).side).toBe(13)
  expect(plan({ width: "11", length: "11" }, "yield").message).toBe("narrow")
  expect(plan({ width: "12.513" }, "yield").message).toBe("narrow")
  expect(plan({ width: "12.514" }, "yield").raw).toBeDefined()
})
test("rejects invalid sizes and deductions", () => {
  expect(plan({ target: "" }).message).toBe("empty")
  expect(plan({ strip: "0" }).message).toBe("invalid")
  expect(plan({ seam: "-1" }).message).toBe("allowance")
  expect(plan({ loss: "100" }).message).toBe("percent")
  expect(plan({ length: "12345" }, "yield").message).toBe("invalid")
})
test("switches modes and retains independent unit inputs", () => {
  render(<Client messages={m} lang="en" />)
  const output = () => screen.getByRole("status").textContent
  expect(output()).toContain("30 × 30 cm")
  fireEvent.click(screen.getByLabelText(m.yield))
  expect(output()).toContain("251.424 cm")
  const width = screen.getByRole("textbox", { name: m.width })
  fireEvent.change(width, { target: { value: "bad" } })
  expect(width.getAttribute("aria-invalid")).toBe("true")
  expect(output()).toBe(m.invalid)
  const unit = screen.getByRole("combobox")
  fireEvent.change(unit, { target: { value: "in" } })
  expect(output()).toContain("185.063 in")
  fireEvent.change(width, { target: { value: "0.003" } })
  fireEvent.change(screen.getByRole("textbox", { name: m.length }), {
    target: { value: "0.003" },
  })
  fireEvent.change(screen.getByRole("textbox", { name: m.seam }), {
    target: { value: "0" },
  })
  fireEvent.change(screen.getByRole("textbox", { name: m.strip }), {
    target: { value: "0.001" },
  })
  fireEvent.change(screen.getByRole("textbox", { name: m.loss }), {
    target: { value: "99" },
  })
  expect(output()).toContain("0.00009 in")
  fireEvent.change(unit, { target: { value: "cm" } })
  expect(output()).toBe(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(output()).toBe(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(output()).toContain("251.424 cm")
})
