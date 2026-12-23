import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { coordinate, solve } from "./core/segment"
import m from "./messages/en.json"
afterEach(cleanup)
function segment(values: string[], lang = "en") {
  return solve(
    values.map((v) => coordinate(v, lang)),
    lang
  )
}
test("preserves exact rational lengths, midpoints and differences", () => {
  expect(segment(["-1", "2", "5", "6"])).toMatchObject({
    distance: "√52 ≈ 7.211102551",
    squared: "52",
    delta: "(6, 4)",
    midpoint: "(2, 4)",
  })
  expect(segment(["0", "0", "0", "2", "3", "6"])).toMatchObject({
    distance: "7",
    midpoint: "(1, 3/2, 3)",
  })
  expect(segment(["0", "0", "1/2", "2/3"])).toMatchObject({
    distance: "5/6",
    midpoint: "(1/4, 1/3)",
  })
  expect(segment(["1,5", "-1/2", "1", "0"], "de")?.distance).toBe(
    "√(1/2) ≈ 0,7071067812"
  )
  expect(segment(["0", "0", "0", "0"])?.distance).toBe("0")
})
test("subtracts before approximating, including at very small scales", () => {
  const big = 10n ** 35n
  expect(segment([String(big), "0", String(big + 1n), "0"])?.distance).toBe("1")
  expect(segment(["0", "0", "0.00000001", "0.00000001"])?.distance).toContain(
    "1.414213562E-8"
  )
  expect(segment(["0", "0", String(big), String(big)])?.distance).toContain(
    "1.414213562E35"
  )
  expect(coordinate("5".repeat(41), "en")).toBe("invalid")
})
test("discards hidden axis errors and handles coincident and vertical points", () => {
  const { container } = render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("(2, 4)")).toBeTruthy()
  edit("x₂", "-1")
  expect(screen.getByText("4")).toBeTruthy()
  edit("y₂", "2")
  expect(screen.getAllByText("0")).toHaveLength(2)
  expect(container.querySelector("svg[viewBox^='-160']")).toBeNull()
  click("3D")
  edit("z₂", "1/0")
  expect(screen.getByRole("alert")).toBeTruthy()
  expect(screen.queryByText(m.copy)).toBeNull()
  click("2D")
  expect(screen.getAllByText("0")).toHaveLength(2)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText("x₁"))
  click("3D")
  click(m.example)
  edit("z₂", "\u202e3")
  expect(screen.getByDisplayValue("3")).toBeTruthy()
  expect(screen.getByText("(2, 4, 3/2)")).toBeTruthy()
})
test("keeps negative fractional coordinates together when copying in RTL", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  try {
    render(<Calculator lang="he" messages={m} />)
    const edit = (name: string, value: string) =>
      fireEvent.change(screen.getByLabelText(name), { target: { value } })
    edit("x₂", "0")
    edit("y₂", "8")
    edit("y₂", "1")
    fireEvent.click(screen.getByText(m.copy))
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u2066(-1/2, 3/2)\u2069")
    )
    await screen.findByText(m.copied)
  } finally {
    vi.unstubAllGlobals()
  }
})
