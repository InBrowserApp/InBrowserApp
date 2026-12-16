import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Generator from "./client"
import m from "./messages/en.json"
import { radius } from "./core/radius"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test.each([
  [[8, 8, 8, 8], "8px"],
  [[40, 0, 40, 0], "40px 0"],
  [[8, 16, 24, 16], "8px 16px 24px"],
  [[8, 16, 24, 0], "8px 16px 24px 0"],
] as const)("shortens clockwise radii %j", (values, expected) => {
  expect(radius({ unit: "px", x: [...values] })).toBe(expected)
})

const click = (name: string) => fireEvent.click(screen.getByText(name))
const change = (index: number, value: string) =>
  fireEvent.change(screen.getAllByRole("slider")[index]!, { target: { value } })

test("edits and copies elliptical corners", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Generator messages={m} />)
  expect(screen.getByText("border-radius: 24px;")).toBeTruthy()
  click("%")
  change(0, "30")
  click(m.separate)
  expect(screen.getByText("border-radius: 30%;")).toBeTruthy()
  change(1, "15")
  expect(screen.getByText("border-radius: 30% / 15%;")).toBeTruthy()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  change(1, "16")
  expect(screen.queryByText(m.copied)).toBeNull()
  expect(writeText).toHaveBeenCalledWith("border-radius: 30% / 15%;")
})

test("links and unlinks both axes and switches presets", () => {
  render(<Generator messages={m} />)
  click(m.blob)
  expect(screen.getAllByRole("slider")).toHaveLength(8)
  click(m.linked)
  expect(screen.getByText("border-radius: 60% / 35%;")).toBeTruthy()
  click(m.linked)
  change(3, "70")
  expect(screen.getByText("border-radius: 60% 60% 60% 70% / 35%;")).toBeTruthy()
  click(m.separate)
  expect(screen.getByText("border-radius: 60% 60% 60% 70%;")).toBeTruthy()
  click(m.opposite)
  expect(screen.getByText("border-radius: 40px 0;")).toBeTruthy()
  click(m.pill)
  expect(screen.getByText("border-radius: 100px;")).toBeTruthy()
})
