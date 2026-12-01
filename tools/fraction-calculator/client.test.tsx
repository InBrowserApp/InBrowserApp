import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import FractionCalculator from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function mount(lang = "en") {
  render(<FractionCalculator lang={lang} messages={messages} />)
  return {
    first: screen.getByLabelText(messages.first),
    second: screen.getByLabelText(messages.second),
    operation: screen.getByLabelText(messages.operation),
  }
}

describe("Fraction Calculator", () => {
  it("shows the worked example and recomputes when input changes", () => {
    const { first } = mount()
    expect(screen.getByText("9/4")).toBeTruthy()
    expect(screen.getByText("6/4 + 3/4")).toBeTruthy()
    expect(screen.getByText("2 1/4")).toBeTruthy()
    fireEvent.change(first, { target: { value: "1/4" } })
    expect(screen.getAllByText("1")).toHaveLength(2)
    expect(screen.queryByText("9/4")).toBeNull()
  })

  it("lets users correct invalid input and division by zero", () => {
    const { first, second, operation } = mount()
    fireEvent.change(first, { target: { value: "1/" } })
    expect(screen.queryByText(messages.invalid)).toBeNull()
    fireEvent.blur(first)
    expect(screen.getByText(messages.invalid)).toBeTruthy()
    fireEvent.change(first, { target: { value: "1/0" } })
    fireEvent.blur(first)
    expect(screen.getByText(messages.zeroDenominator)).toBeTruthy()
    fireEvent.focus(first)
    expect(screen.getByText(messages.zeroDenominator)).toBeTruthy()
    fireEvent.change(first, { target: { value: "1/" } })
    expect(screen.queryByText(messages.invalid)).toBeNull()
    fireEvent.change(first, { target: { value: "1" } })
    fireEvent.change(operation, { target: { value: "divide" } })
    fireEvent.change(second, { target: { value: "0" } })
    expect(screen.getByText(messages.divideByZero)).toBeTruthy()
    expect(screen.queryByRole("button", { name: messages.copy })).toBeNull()
    fireEvent.change(second, { target: { value: "3" } })
    expect(screen.getByText("≈ 0.333333333333")).toBeTruthy()
    expect(screen.queryByText(messages.divideByZero)).toBeNull()
  })

  it("simplifies one localized input and restores the example", () => {
    const { first, operation } = mount("de")
    fireEvent.change(operation, { target: { value: "simplify" } })
    expect(screen.queryByLabelText(messages.second)).toBeNull()
    fireEvent.change(first, { target: { value: "0,125" } })
    expect(screen.getByText("1/8")).toBeTruthy()
    expect(screen.getByText("0,125 = 125/1000")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(screen.getByLabelText(messages.second)).toBeTruthy()
    expect(screen.getByText("9/4")).toBeTruthy()
  })

  it("copies the exact answer, rather than its decimal representation", async () => {
    mount()
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue()
    fireEvent.click(screen.getByRole("button", { name: messages.copy }))
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("9/4"))
    expect(await screen.findByText(messages.copied)).toBeTruthy()
  })
})
