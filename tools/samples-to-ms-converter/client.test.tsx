import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { convert } from "./core/samples"
import Converter from "./client"
import m from "./messages/en.json"

test("computes per-channel durations at common and custom sample rates", () => {
  expect(convert("48000", "480", "samples", "en").result?.ms.toString()).toBe(
    "10"
  )
  expect(
    convert("９６０００", "２５６", "samples", "ja").result?.ms.toString()
  ).toBe("2.666667")
  expect(convert("١٦٠٠٠", "٠", "samples", "ar").result?.ms.toString()).toBe("0")
  expect(convert("12345", "1", "samples", "en").result?.ms.toString()).toBe(
    "0.081004"
  )
})

test("accepts space grouping only for locales that use it", () => {
  for (const rate of ["48 000", "48\u00a0000", "48\u202f000"]) {
    expect(convert(rate, "480", "samples", "fr").result?.ms.toString()).toBe(
      "10"
    )
  }
  expect(convert("48 00", "1", "samples", "fr").rate).toBeNull()
  expect(convert("48 000", "1", "samples", "en").rate).toBeNull()
  expect(convert("10,00,000", "1", "samples", "hi").rate?.toString()).toBe(
    "1000000"
  )
})

test("rounds halfway up and derives the actual time from whole samples", () => {
  for (const [time, count, duration] of [
    ["1", "44", "0.997732"],
    ["4,999999", "220", "4.988662"],
    ["5", "221", "5.011338"],
    ["0,001", "0", "0"],
  ] as const) {
    const result = convert("44.100", time, "ms", "de").result
    expect(result?.samples.toString()).toBe(count)
    expect(result?.ms.toString()).toBe(duration)
  }
})

test("distinguishes missing values from malformed or out-of-range input", () => {
  for (const rate of [
    "0",
    "1.5",
    "1000001",
    "-44",
    "1e5",
    "oops",
    "9".repeat(40),
  ])
    expect(convert(rate, "1", "ms", "en").rate).toBeNull()
  for (const count of ["-1", "0.5", "1000000000000"])
    expect(convert("1", count, "samples", "en").input).toBeNull()
  for (const time of ["0.0000001", "1000000000"])
    expect(convert("1", time, "ms", "en").input).toBeNull()
  expect(convert("", "1", "ms", "en").buffers).toBeUndefined()
  expect(convert("1000000", "", "samples", "en").buffers).toHaveLength(7)
})

test("updates the buffer table, preserves both inputs and clears stale results", () => {
  render(<Converter lang="en" messages={m} />)
  const result = () => screen.getByRole("status").textContent
  expect(result()).toBe("5.333333 ms")
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click("44.1 kHz")
  expect(screen.getByRole("table").textContent).toContain("5.804989")
  click(m.ms)
  expect(result()).toContain("221")
  fireEvent.change(screen.getByLabelText(m.ms), { target: { value: "1" } })
  expect(result()).toContain("0.997732 ms")
  click(m.samples)
  expect(result()).toBe("5.804989 ms")
  click(m.ms)
  expect(result()).toContain("0.997732 ms")
  fireEvent.change(screen.getByLabelText(m.rate), { target: { value: "0" } })
  screen.getByText(m.rateError)
  expect(result()).toBe(m.empty)
  expect(screen.queryByRole("table")).toBeNull()
  click(m.reset)
  expect(result()).toBe("5.333333 ms")
})
