import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import ProbabilityDistributionCalculator from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function mount(lang = "en") {
  render(<ProbabilityDistributionCalculator lang={lang} messages={messages} />)
  return {
    distribution: screen.getByLabelText(messages.distribution),
    event: screen.getByLabelText(messages.event),
    result: within(screen.getByRole("region", { name: messages.probability })),
  }
}

describe("Probability Distribution Calculator", () => {
  it("shows the standard normal interval and supports a tiny upper tail", () => {
    const { event, result } = mount()
    expect(result.getByText("P(-1 ≤ X ≤ 1)")).toBeTruthy()
    expect(result.getByText("0.6826894921371")).toBeTruthy()
    expect(screen.queryByRole("option", { name: messages.exactly })).toBeNull()
    fireEvent.change(event, { target: { value: "atLeast" } })
    fireEvent.change(screen.getByLabelText(messages.value), {
      target: { value: "12" },
    })
    expect(result.getByText("P(X ≥ 12)")).toBeTruthy()
    expect(result.getByText("1.776482112078E-33")).toBeTruthy()
  })

  it("retains choices when switching distributions and resets the active example", () => {
    const { distribution, event, result } = mount("de")
    fireEvent.change(distribution, { target: { value: "binomial" } })
    expect(result.getByText("0,24609375")).toBeTruthy()
    fireEvent.change(event, { target: { value: "between" } })
    expect(screen.getByText(messages.inclusive)).toBeTruthy()
    fireEvent.change(screen.getByLabelText(messages.lower), {
      target: { value: "7" },
    })
    expect(screen.getByText(messages.reversed)).toBeTruthy()
    fireEvent.change(distribution, { target: { value: "poisson" } })
    expect(result.getByText("P(X ≤ 2)")).toBeTruthy()
    fireEvent.change(distribution, { target: { value: "binomial" } })
    expect(screen.getByText(messages.reversed)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(result.getByText("P(X = 5)")).toBeTruthy()
  })

  it("explains invalid parameters and recovers on edit", () => {
    const { distribution, event, result } = mount()
    function invalid(label: string, value: string, response: string) {
      const input = screen.getByLabelText(label)
      fireEvent.change(input, { target: { value } })
      fireEvent.blur(input)
      expect(screen.getByText(response)).toBeTruthy()
      expect(result.getByText(messages.empty)).toBeTruthy()
    }
    invalid(messages.deviation, "0", messages.positive)
    fireEvent.change(event, { target: { value: "atMost" } })
    expect(screen.getByText(messages.positive)).toBeTruthy()
    invalid(messages.mean, "bad", messages.invalidNumber)
    fireEvent.change(distribution, { target: { value: "binomial" } })
    invalid(messages.value, "1.5", messages.wholeNumber)
    invalid(messages.value, "2.00000000000000001", messages.wholeNumber)
    invalid(messages.trials, "-2", messages.trialCount)
    invalid(messages.success, "1.5", messages.probabilityRange)
    invalid(messages.success, "1.00000000000000001", messages.probabilityRange)
    invalid(messages.success, "-0.1", messages.probabilityRange)
    fireEvent.change(distribution, { target: { value: "poisson" } })
    invalid(messages.rate, "-1", messages.nonnegative)
    fireEvent.change(screen.getByLabelText(messages.rate), {
      target: { value: "" },
    })
    expect(screen.queryByText(messages.nonnegative)).toBeNull()
    fireEvent.change(screen.getByLabelText(messages.rate), {
      target: { value: "3" },
    })
    expect(result.getByText("P(X ≤ 2)")).toBeTruthy()
  })

  it("distinguishes close bounds and avoids displaying a near-certain result as certain", () => {
    const { event, result } = mount()
    fireEvent.change(screen.getByLabelText(messages.lower), {
      target: { value: "1" },
    })
    fireEvent.change(screen.getByLabelText(messages.upper), {
      target: { value: "1.0000000000000002" },
    })
    expect(result.getByText("P(1 ≤ X ≤ 1.0000000000000002)")).toBeTruthy()
    fireEvent.change(event, { target: { value: "atMost" } })
    fireEvent.change(screen.getByLabelText(messages.value), {
      target: { value: "8" },
    })
    expect(result.getByText("0.9999999999999993")).toBeTruthy()
    expect(result.queryByText("100%")).toBeNull()
    fireEvent.change(screen.getByLabelText(messages.value), {
      target: { value: "1e308" },
    })
    expect(result.getByText("P(X ≤ 1E308)")).toBeTruthy()
  })

  it("copies an unrounded decimal result", async () => {
    const { result } = mount()
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue()
    fireEvent.click(result.getByRole("button", { name: messages.copy }))
    await waitFor(() => expect(writeText).toHaveBeenCalledOnce())
    const copied = writeText.mock.calls[0]?.[0] ?? ""
    expect(Number(copied)).toBeCloseTo(0.682689492137086, 14)
    expect(copied).not.toBe("0.6826894921371")
  })
})
