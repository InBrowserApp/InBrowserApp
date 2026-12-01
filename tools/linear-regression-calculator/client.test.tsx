import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import LinearRegressionCalculator from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function mount(lang = "en") {
  render(<LinearRegressionCalculator lang={lang} messages={messages} />)
  return {
    pairs: screen.getByLabelText(messages.pairs),
    x: screen.getByLabelText(messages.inputX),
  }
}

describe("Linear Regression Calculator", () => {
  it("shows a fitted line, chart, and prediction from the example", () => {
    const { x } = mount()
    expect(screen.getByText("ŷ = 1.7x + 1.5")).toBeTruthy()
    expect(screen.getByRole("img", { name: messages.plot })).toBeTruthy()
    const output = screen.getByRole("status", { name: messages.outputY })
    expect(output.textContent).toBe("8.3")
    fireEvent.change(x, { target: { value: "5" } })
    expect(output.textContent).toBe("10")
    expect(screen.getByText(messages.extrapolation)).toBeTruthy()
    fireEvent.change(x, { target: { value: "0" } })
    expect(screen.getByText(messages.extrapolation)).toBeTruthy()
  })

  it("keeps input on invalid rows and loads the example on request", () => {
    const { pairs } = mount()
    fireEvent.change(pairs, { target: { value: "1 2\n3 broken" } })
    fireEvent.blur(pairs)
    expect(screen.getByText("Line 2 needs two valid numbers.")).toBeTruthy()
    expect(pairs.getAttribute("aria-invalid")).toBe("true")
    expect(screen.queryByRole("img", { name: messages.plot })).toBeNull()
    fireEvent.change(pairs, { target: { value: "1 2" } })
    expect(screen.getByText(messages.needPairs)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(screen.getByText("ŷ = 1.7x + 1.5")).toBeTruthy()
  })

  it("explains a vertical series and a fit with constant Y", () => {
    const { pairs } = mount()
    fireEvent.change(pairs, { target: { value: "1 2\n1 3" } })
    expect(screen.getByText(messages.constantX)).toBeTruthy()
    fireEvent.change(pairs, { target: { value: "1 2\n2 2" } })
    expect(screen.getByText(messages.constantY)).toBeTruthy()
    expect(screen.getByText("ŷ = 0x + 2")).toBeTruthy()
    expect(screen.getByRole("img", { name: messages.plot })).toBeTruthy()
  })

  it("formats localized results and retains the fit during X correction", () => {
    const { pairs, x } = mount("de")
    expect(screen.getByText("ŷ = 1,7x + 1,5")).toBeTruthy()
    fireEvent.change(x, { target: { value: "bad" } })
    fireEvent.blur(x)
    expect(screen.getByText(messages.invalidX)).toBeTruthy()
    expect(x.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByText("ŷ = 1,7x + 1,5")).toBeTruthy()
    fireEvent.change(x, { target: { value: "" } })
    fireEvent.blur(x)
    expect(screen.queryByText(messages.invalidX)).toBeNull()
    fireEvent.change(pairs, { target: { value: "0;−1,25\n1;−2,75" } })
    expect(screen.getByText("ŷ = -1,5x − 1,25")).toBeTruthy()
  })

  it("copies the fitted equation and its statistics", async () => {
    mount()
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue()
    fireEvent.click(screen.getByRole("button", { name: messages.copy }))
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith(
        "ŷ = 1.7x + 1.5\nSlope\t1.7\nY-intercept\t1.5\nR²\t0.9796610169"
      )
    )
  })

  it("displays slopes outside the floating point range without overflowing the plot", () => {
    const { pairs } = mount()
    fireEvent.change(pairs, { target: { value: "0 0\n0.001 1e308" } })
    expect(screen.getByText("1e+311")).toBeTruthy()
    expect(screen.getByRole("img", { name: messages.plot })).toBeTruthy()
  })

  it("keeps the equation and distinct chart bounds for timestamp data", () => {
    const { pairs, x } = mount()
    fireEvent.change(pairs, {
      target: { value: "1700000000000 2\n1700000000001 5" },
    })
    fireEvent.change(x, { target: { value: "1700000000000" } })
    expect(screen.getByText("ŷ = 3x − 5.099999999998E12")).toBeTruthy()
    expect(
      screen.getByRole("status", { name: messages.outputY }).textContent
    ).toBe("2")
    const chart = within(screen.getByRole("img", { name: messages.plot }))
    expect(chart.getByText("1.7E12")).toBeTruthy()
    expect(chart.getByText("1.700000000001E12")).toBeTruthy()

    fireEvent.change(pairs, {
      target: { value: "1700000000000000000 2\n1700000000000000001 5" },
    })
    fireEvent.change(x, { target: { value: "1700000000000000000" } })
    expect(screen.getByText("ŷ = 3x − 5.099999999999999998E18")).toBeTruthy()
    expect(
      screen.getByRole("status", { name: messages.outputY }).textContent
    ).toBe("2")
  })

  it("offers a relative axis for closer values and indicates rounded equations", () => {
    const { pairs } = mount()
    const large = `1${"0".repeat(100)}`
    const next = `1${"0".repeat(99)}1`
    fireEvent.change(pairs, { target: { value: `${large} 2\n${next} 5` } })
    expect(screen.getByText("ΔX").getAttribute("title")).toBe("X − 1e+100")
    fireEvent.change(pairs, { target: { value: "0 0\n3 1" } })
    expect(screen.getByText(/^ŷ ≈/)).toBeTruthy()
  })
})
