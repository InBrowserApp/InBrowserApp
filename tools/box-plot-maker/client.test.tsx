import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { analyze, example } from "./core/plot"
import Maker from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("interpolates quartiles and keeps observations on the fences", () => {
  expect(analyze("1,2,3,4", "en")).toMatchObject({
    stats: { q1: "1.75", median: "2.5", q3: "3.25" },
  })
  expect(analyze("−3 0 0 1 1 2 2 2 5", "en")).toMatchObject({
    stats: { low: "-3", high: "5", outliers: "0" },
  })
  expect(analyze("−1,5; 0,5\n2,5", "de")).toMatchObject({
    stats: { median: "0,5", q1: "-0,5" },
  })
  expect(analyze("0 1 1 1 1 1 1 1 1 2 2", "en")).toMatchObject({
    stats: { iqr: "0", low: "1", high: "1", outliers: "3" },
    markers: [24, 576],
  })
  expect(
    analyze("999999999999.999998 999999999999.999999", "en")
  ).toMatchObject({
    stats: { median: "999999999999.9999985", iqr: "0.0000005" },
  })
})

test("bounds input and identifies the invalid observation", () => {
  for (const text of ["2 1e3", "2 abc", "2 0.0000001", "2 " + "1".repeat(33)])
    expect(analyze(text, "en")).toEqual({ kind: "invalid", position: 2 })
  expect(analyze("1 ".repeat(10001), "en").kind).toBe("limit")
  expect(analyze(" ".repeat(200001), "en").kind).toBe("limit")
})

test("exports the visible plot, copies statistics, clears and recovers from invalid input", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Maker lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const area = screen.getByLabelText(m.data)
  const edit = (value: string) => fireEvent.change(area, { target: { value } })
  const plot = () => screen.getByRole("img", { name: m.plot })
  expect(plot().querySelector("circle")?.getAttribute("cx")).toBe("576")
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "box-plot.svg")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Upper whisker — 8\nOutlier count — 1")
  )
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(area).toHaveProperty("value", example)
  edit("1 x")
  expect(screen.getByRole("alert").textContent).toContain("2")
  expect(screen.queryByRole("img")).toBeNull()
  edit("1 ".repeat(10001))
  expect(screen.getByText(m.limit)).toBeTruthy()
  edit("-0 0")
  expect(plot().querySelector("text")?.textContent).toBe("0")
  edit("-999999999999 999999999999")
  expect(plot().querySelectorAll("text")).toHaveLength(2)
  edit("999999999999 999999999999")
  expect(plot().querySelectorAll("text")).toHaveLength(1)
})
