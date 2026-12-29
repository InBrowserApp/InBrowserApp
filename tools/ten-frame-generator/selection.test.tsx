import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import TenFrameGenerator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

it("limits the single frame to ten without losing a chosen teen number", () => {
  render(<TenFrameGenerator lang="en" messages={m} />)
  const select = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("combobox", { name }), {
      target: { value },
    })
  select(m.layout, "double")
  select(m.content, "one")
  select(m.number, "14")
  select(m.layout, "single")
  expect(
    screen.getByRole<HTMLSelectElement>("combobox", { name: m.number }).value
  ).toBe("10")
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(10)
  select(m.layout, "double")
  expect(
    screen.getByRole<HTMLSelectElement>("combobox", { name: m.number }).value
  ).toBe("14")
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(14)
})
