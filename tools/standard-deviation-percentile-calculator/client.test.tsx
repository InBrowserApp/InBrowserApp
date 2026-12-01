import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import StatisticsCalculator from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function mount(lang = "en") {
  render(<StatisticsCalculator lang={lang} messages={messages} />)
  return {
    dataset: screen.getByLabelText(messages.dataset),
    percentile: screen.getByLabelText(messages.percentile),
    output: within(screen.getByRole("region", { name: messages.results })),
  }
}

describe("Standard Deviation and Percentile Calculator", () => {
  it("shows both primary results and switches between conventions", () => {
    const { output } = mount()
    expect(output.getByText("3.16227766")).toBeTruthy()
    expect(output.getByText("9.2")).toBeTruthy()
    fireEvent.click(screen.getByRole("radio", { name: messages.population }))
    expect(output.getByText("2.828427125")).toBeTruthy()
    expect(output.getByText("9.2")).toBeTruthy()
  })

  it("keeps dataset statistics while a requested percentile is invalid", () => {
    const { percentile, output } = mount("de")
    fireEvent.change(percentile, { target: { value: "101" } })
    fireEvent.blur(percentile)
    expect(percentile.getAttribute("aria-invalid")).toBe("true")
    expect(output.getByText("3,16227766")).toBeTruthy()
    expect(output.queryByText("9,2")).toBeNull()
    fireEvent.change(percentile, { target: { value: "37,5" } })
    expect(percentile.getAttribute("aria-invalid")).toBeNull()
    expect(output.getAllByText("5")).toHaveLength(2)
  })

  it("shows the position of an invalid observation and recovers on edit", () => {
    const { dataset, output } = mount()
    fireEvent.change(dataset, { target: { value: "4\nnot-a-number" } })
    fireEvent.blur(dataset)
    expect(screen.getByText("Value 2 is invalid.")).toBeTruthy()
    expect(output.getByText(messages.empty)).toBeTruthy()
    fireEvent.change(dataset, { target: { value: "4" } })
    expect(screen.queryByText("Value 2 is invalid.")).toBeNull()
    expect(output.getByText(messages.oneValue)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(output.getByText("9.2")).toBeTruthy()
  })

  it("copies a labeled summary using the current convention", async () => {
    const { output } = mount()
    fireEvent.click(screen.getByRole("radio", { name: messages.population }))
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue()
    fireEvent.click(output.getByRole("button", { name: messages.copy }))
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith(
        "Population\nStandard deviation\t2.828427125\nPercentile 90\t9.2\nNumber of values\t5\nMean\t6\nMedian\t6\nVariance\t8"
      )
    )
  })

  it("shows scientific notation for very large and very small results", () => {
    const { dataset, output } = mount()
    fireEvent.change(dataset, { target: { value: "-1e308\n1e308" } })
    expect(output.getByText("2.000000000e+616")).toBeTruthy()
    fireEvent.change(dataset, { target: { value: "0\n1e-200" } })
    expect(output.getByText("5.000000000e-401")).toBeTruthy()
    fireEvent.change(dataset, { target: { value: "1e-161 3e-161 4e-161" } })
    fireEvent.click(screen.getByRole("radio", { name: messages.population }))
    expect(output.getByText("1.555555556e-322")).toBeTruthy()
  })

  it("keeps the requested percentile visible at the precision entered", () => {
    const { dataset, percentile, output } = mount()
    fireEvent.change(dataset, { target: { value: "-1e18\n0" } })
    fireEvent.change(percentile, { target: { value: "99.9999999999" } })
    expect(output.getByText("Percentile 99.9999999999")).toBeTruthy()
    expect(output.getByText("-1000000")).toBeTruthy()
  })
})
