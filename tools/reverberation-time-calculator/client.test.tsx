import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import ReverberationTimeCalculator from "./client"
import messages from "./messages/en.json"
import german from "./messages/de.json"

afterEach(cleanup)

const change = (input: string, value: string) =>
  fireEvent.change(screen.getByRole("textbox", { name: input }), {
    target: { value },
  })

it("shows both RT60 crossings and updates when room absorption changes", () => {
  const { container } = render(
    <ReverberationTimeCalculator language="en" messages={messages} />
  )
  expect(screen.getByText("0.621 s")).toBeDefined()
  expect(screen.getByText("0.5683 s")).toBeDefined()
  expect(screen.getByText("64.8 m³")).toBeDefined()
  expect(screen.getByText("16.8 m²")).toBeDefined()
  const lines = () => Array.from(container.querySelectorAll("figure line"))
  const before = lines().map((line) => Number(line.getAttribute("x2")))
  expect(before[0]).toBeGreaterThan(before[1]!)
  expect(lines().every((line) => line.getAttribute("y2") === "150")).toBe(true)
  change(messages.walls, "0.4")
  expect(screen.queryByText("0.621 s")).toBeNull()
  expect(screen.getByText("27.6 m²")).toBeDefined()
  expect(lines().map((line) => Number(line.getAttribute("x2")))).not.toEqual(
    before
  )

  for (const field of [messages.floor, messages.ceiling, messages.walls])
    change(field, "0")
  expect(screen.getAllByText(messages.noDecay)).toHaveLength(2)
  expect(lines().every((line) => line.getAttribute("y2") === "0")).toBe(true)
  for (const field of [messages.floor, messages.ceiling, messages.walls])
    change(field, "1")
  expect(screen.getByText("0 s")).toBeDefined()
  expect(lines()[1]?.getAttribute("x2")).toBe("0")
})

it("converts dimensions and volume/area, preserving invalid drafts until fixed", () => {
  render(<ReverberationTimeCalculator language="en" messages={messages} />)
  const units = screen.getByRole("combobox", { name: messages.units })
  const length = screen.getByRole("textbox", {
    name: messages.length,
  }) as HTMLInputElement
  fireEvent.change(units, { target: { value: "ft" } })
  expect(Number(length.value)).toBeCloseTo(19.685, 3)
  expect(screen.getByText("0.621 s")).toBeDefined()
  expect(screen.getByText("2288 ft³")).toBeDefined()
  expect(screen.getByText("180.8 ft²")).toBeDefined()
  fireEvent.change(units, { target: { value: "m" } })
  expect(length.value).toBe("6")
  change(messages.length, "")
  expect(screen.getByText(messages.dimensionsError)).toBeDefined()
  expect(screen.queryByRole("region", { name: messages.estimates })).toBeNull()
  fireEvent.change(units, { target: { value: "ft" } })
  expect(length.value).toBe("")
  change(messages.length, "19.685")
  expect(screen.getByRole("region", { name: messages.estimates })).toBeDefined()
  change(messages.floor, "1.5")
  expect(screen.getByText(messages.absorptionError)).toBeDefined()
  expect(screen.queryByRole("region", { name: messages.estimates })).toBeNull()
})

it("uses localized initial values and accepts a comma coefficient", () => {
  render(<ReverberationTimeCalculator language="de" messages={german} />)
  const height = screen.getByRole("textbox", {
    name: german.height,
  }) as HTMLInputElement
  expect(height.value).toBe("2,7")
  change(german.floor, "0,25")
  expect(screen.getByText("19,2 m²")).toBeDefined()
  expect(screen.queryByText(german.absorptionError)).toBeNull()
})
