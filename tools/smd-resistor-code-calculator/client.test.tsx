import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { decode, formatReading } from "./core/decode"
import Client from "./client"
import m from "./messages/en.json"

test("distinguishes digit counts, decimal markers and zero-ohm links", () => {
  expect(decode("100")).toEqual([{ kind: "three", ohms: 10, factors: [10, 1] }])
  expect(decode("1002")).toEqual([
    { kind: "four", ohms: 10000, factors: [100, 100] },
  ])
  expect(decode("000")).toEqual([{ kind: "jumper", ohms: 0 }])
  expect(decode("R22")).toEqual([{ kind: "decimal", ohms: 0.22 }])
  expect(decode("15R0")).toEqual([{ kind: "decimal", ohms: 15 }])
})
test("uses the E96 table and alternative multiplier letters", () => {
  expect(decode("01C")).toMatchObject([{ ohms: 10000 }])
  expect(decode("68X")).toMatchObject([{ factors: [499, 0.1] }])
  expect(decode("96F")).toMatchObject([{ ohms: 97600000 }])
  expect(decode("29H")).toEqual(decode("29B"))
  expect(decode("76S")).toEqual(decode("76X"))
  expect(decode("01Z")).toMatchObject([{ ohms: 0.1 }])
})
test("shows both readings only when a trailing R changes the value", () => {
  expect(decode("10R")).toMatchObject([
    { kind: "decimal", ohms: 10 },
    { kind: "EIA-96", ohms: 1.24 },
  ])
  expect(decode("01R")).toEqual([{ kind: "decimal", ohms: 1 }])
  expect(decode("99R")).toEqual([{ kind: "decimal", ohms: 99 }])
})
test("rejects unsupported markings without dropping extra characters", () => {
  for (const s of ["00A", "97C"]) expect(decode(s)).toBe("indexError")
  for (const s of ["001", "R0R", "4.7", "-12", "12345", "01Q", "0R000"])
    expect(decode(s)).toBe("invalid")
})
test("formats localized scaled values and equivalent ohms without float noise", () => {
  expect(formatReading({ kind: "decimal", ohms: 0.22 }, "de")).toEqual({
    value: "220 mΩ",
    detail: "0,22 Ω",
  })
  expect(
    formatReading(
      { kind: "EIA-96", ohms: 499 * 0.1, factors: [499, 0.1] },
      "en"
    )
  ).toEqual({ value: "49.9 Ω", detail: "499 × 0.1 Ω = 49.9 Ω" })
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("pastes a code, selects an alternative reading, copies and clears", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const input = screen.getByLabelText(m.marking)
  const enter = (value: string) =>
    fireEvent.change(input, { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByText(m.empty)).toBeTruthy()
  enter(" ４ｒ７ ")
  expect(screen.getByText("4.7 Ω")).toBeTruthy()
  enter("12")
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(input.getAttribute("aria-invalid")).toBe("false")
  enter("R")
  expect(screen.getByText(m.empty)).toBeTruthy()
  enter("97A")
  expect(screen.getByText(m.indexError)).toBeTruthy()
  expect(screen.queryByText("4.7 Ω")).toBeNull()
  click("10R")
  expect(screen.getByText(m.ambiguous)).toBeTruthy()
  click("Copy 1.24 Ω")
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith("1.24 Ω")
  click("000")
  expect(screen.getByText("0 Ω")).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect((input as HTMLInputElement).value).toBe("")
})
