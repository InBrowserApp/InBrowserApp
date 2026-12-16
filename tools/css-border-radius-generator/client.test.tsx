import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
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
function change(name: string, value: string, axis?: string) {
  const controls = axis
    ? within(screen.getByRole("group", { name: axis }))
    : screen
  fireEvent.change(controls.getByRole("slider", { name }), {
    target: { value },
  })
}

test("edits and copies elliptical corners", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Generator messages={m} />)
  expect(screen.getByText("border-radius: 24px;")).toBeTruthy()
  click("%")
  change(m.all, "30")
  expect(screen.getByRole("img").style.borderRadius).toBe("30%")
  click(m.separate)
  expect(screen.getByText("border-radius: 30%;")).toBeTruthy()
  change(m.all, "15", m.vertical)
  expect(screen.getByText("border-radius: 30% / 15%;")).toBeTruthy()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  change(m.all, "16", m.vertical)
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
  change(m.bl, "70", m.horizontal)
  expect(screen.getByText("border-radius: 60% 60% 60% 70% / 35%;")).toBeTruthy()
  click(m.separate)
  expect(screen.getByText("border-radius: 60% 60% 60% 70%;")).toBeTruthy()
  click(m.opposite)
  expect(screen.getByText("border-radius: 40px 0;")).toBeTruthy()
  click(m.pill)
  expect(screen.getByText("border-radius: 100px;")).toBeTruthy()
})
