import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parseSample, histogram, example } from "./core/histogram"
import Maker from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function group(text: string, bins: number | null = null, lang = "en") {
  const sample = parseSample(text, lang)
  if (sample.kind !== "valid") throw new Error(text)
  return histogram(sample, lang, bins)
}

test("counts internal boundaries on the right and includes the maximum", () => {
  expect(group(example).rows.map((row) => row.count)).toEqual([2, 3, 5, 4, 2])
  expect(group("−0,3; −0,2; −0,2; 0; 0,1", 4, "de").rows).toEqual([
    { interval: "[-0,3; -0,2)", count: 1, frequency: "1", share: "20\u00a0%" },
    { interval: "[-0,2; -0,1)", count: 2, frequency: "2", share: "40\u00a0%" },
    { interval: "[-0,1; 0)", count: 0, frequency: "0", share: "0\u00a0%" },
    { interval: "[0; 0,1]", count: 2, frequency: "2", share: "40\u00a0%" },
  ])
  expect(group("999999999999.999998 999999999999.999999", 2).edges[1]).toBe(
    "999999999999.9999985"
  )
  expect(group("1,1,1", 5).rows).toEqual([
    { interval: "1", frequency: "3", count: 3, share: "100%" },
  ])
})

test("bounds input and identifies the invalid observation", () => {
  for (const text of ["2 1e3", "2 abc", "2 0.0000001", "2 " + "1".repeat(33)])
    expect(parseSample(text, "en")).toEqual({ kind: "invalid", position: 2 })
  expect(parseSample("1 ".repeat(10001), "en").kind).toBe("limit")
  expect(parseSample(" ".repeat(200001), "en").kind).toBe("limit")
})

test("adjusts bins, copies tab-separated rows, downloads and recovers from invalid input", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Maker lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.data), { target: { value } })
  const slide = (value: string) =>
    fireEvent.change(screen.getByRole("slider"), { target: { value } })
  const bars = () =>
    screen.getByRole("img", { name: m.plot }).querySelectorAll("rect title")
      .length
  expect(bars()).toBe(5)
  slide("2")
  expect(bars()).toBe(2)
  click(m.auto)
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "histogram.svg")
  const xml = await vi.mocked(downloadBlob).mock.calls[0]![0].text()
  expect(xml).toContain("<desc>Interval\tFrequency\tPercentage")
  expect(xml).toContain("[90; 100]\t2\t12.5%")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("[90; 100]\t2\t12.5%\nTotal\t16\t100%")
  )
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(bars()).toBe(5)
  edit("1 bad")
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{position}", "2")
  )
  edit("1 ".repeat(10001))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  edit("-3 -3")
  expect(bars()).toBe(1)
  edit("0 10000")
  slide("4")
  expect(bars()).toBe(4)
  edit("1 1.000001")
  slide("50")
  expect(bars()).toBe(50)
})
