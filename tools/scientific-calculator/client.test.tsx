import { Decimal } from "decimal.js"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate } from "./core/calculate"
import Maker from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

test("evaluates a bounded decimal grammar with powers before unary signs", () => {
  for (const [expression, expected] of Object.entries({
    "0.1 + 0.2": "0.3",
    "-3^2": "-9",
    "(-3)^2": "9",
    "2^-2": "0.25",
    "2^3^2": "512",
    "2^3!": "64",
    "0!": "1",
    "170!": "7.257415615308e+306",
    "(5-3)×8÷2": "8",
    "√(3^2+4^2)": "5",
    "+.3e2/10": "3",
    "1,5−١٫٢": "0.3",
    "२+３+๔+۵": "14",
    "ln(e) + log(1000)": "4",
    "0^2": "0",
    "sin(30) + cos(60)": "1",
    "tan(45)": "1",
    "sin(180)": "0",
    "cos(-180)": "-1",
    "asin(.5)": "30",
    "acos(1)": "0",
    "atan(1)": "45",
  }))
    expect(calculate(expression, true).display).toBe(expected)
  expect(calculate("sin(π/6)", false).display).toBe("0.5")
  expect(calculate("atan(1)*4/pi", false).display).toBe("1")
  expect(calculate("Ans*3", true, calculate("1/3", true).value).display).toBe(
    "1"
  )
})
test("keeps guard digits for exact special angles and tiny nonzero results", () => {
  for (const expr of ["sqrt(cos(60)-0.5)", "sqrt(2)^2-2", "1/3*3-1"])
    expect(calculate(expr, true).display).toBe("0")
  expect(calculate("1/(cos(60)-0.5)", true).error).toBe("zero")
  expect(calculate("asin(1)!", true).display).toBe("1.48571596448176e+138")
  expect(calculate("cos(pi/3)-0.5", false).display).toBe("0")
  expect(calculate("asin(1)-pi/2", false).display).toBe("0")
  expect(calculate("sin(1e-45)", false).display).toBe("1e-45")
})

test("keeps both signs of the largest displayed magnitudes reusable", () => {
  for (const sign of ["", "-"]) {
    const shown = calculate(sign + "1e307*9.9999999999999999", true).display!
    expect(shown).toBe(sign + "9.99999999999999e+307")
    expect(calculate(shown, true).display).toBe(shown)
  }
})

test("rejects undefined, incomplete and excessive expressions", () => {
  const errors = {
    syntax: [
      "",
      "2(5)",
      "sin 2",
      ".",
      "(3",
      "sin()",
      "3+",
      "foo(5)",
      "globalThis.alert(1)",
      "2..3",
      "1 2",
    ],
    zero: ["1/0"],
    missing: ["Ans"],
    domain: [
      "ln(-1)",
      "log(0)",
      "acos(2)",
      "sqrt(-1)",
      "0^0",
      "0^-1",
      "tan(90)",
      "(-3)^.5",
    ],
    factorialLimit: ["(-1)!", "2.1!", "171!"],
    limit: ["1".repeat(257)],
    range: [
      "1e308",
      "2^-1e20",
      "1e-301",
      "1e99999",
      "1e-300^1e10",
      "sin(1e13)",
    ],
  }
  for (const [error, expressions] of Object.entries(errors))
    for (const x of expressions) expect(calculate(x, true).error).toBe(error)
  expect(calculate("tan(3*pi/2)", false).error).toBe("domain")
})
test("edits selected text, chains keypad results, handles errors and changes angle mode", () => {
  render(<Maker lang="en" messages={m} />)
  const input = screen.getByLabelText(m.expression) as HTMLInputElement
  const result = () => screen.getByLabelText(m.result).textContent
  const press = (...keys: string[]) =>
    keys.forEach((name) => {
      const key = screen.getByRole("button", { name })
      fireEvent.mouseDown(key)
      fireEvent.click(key)
    })
  const type = (key: string) => fireEvent.keyDown(input, { key })
  press(m.equals, m.degrees, "sin", "3", "0", ")", m.equals)
  expect(result()).toBe("0.5")
  press("×", "2", m.equals, m.equals)
  expect(result()).toBe("1")
  type("ArrowLeft")
  type("+")
  press("4")
  type("Enter")
  expect(result()).toBe("5")
  type(",")
  expect(input.value).toBe(",")
  type("Escape")
  press("2", m.square, m.equals)
  expect(result()).toBe("4")
  press(m.clear, m.sqrt, "9", ")", m.equals)
  expect(result()).toBe("3")
  press(m.back)
  type("=")
  expect(screen.getByRole("alert").textContent).toBe(m.syntax)
  type("Escape")
  press("1", ".", "5")
  input.setSelectionRange(1, 2)
  press("2")
  expect(input.value).toBe("125")
  input.setSelectionRange(1, 3)
  press(m.back)
  expect(input.value).toBe("1")
  fireEvent.change(input, { target: { value: "sin(pi/2)" } })
  fireEvent.keyDown(input, { key: "Enter", isComposing: true })
  press(m.radians)
  type("Enter")
  expect(result()).toBe("1")
})

test("reports precision errors from the decimal library", () => {
  const operation = vi
    .spyOn(Decimal.prototype, "sin")
    .mockImplementationOnce(() => {
      throw new Error("Precision limit exceeded")
    })
  try {
    expect(calculate("sin(1)", false).error).toBe("range")
  } finally {
    operation.mockRestore()
  }
})
