import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Input } from "./core/soil"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function calc(change: Partial<Input>, lang = "en") {
  return calculate({ ...example, ...change }, lang)
}

test("rounds up once after combining beds, including exact imperial boundaries", () => {
  expect(calc({ count: "2", bag: "50" }).result?.order).toEqual({
    bags: "10",
    left: "20 L",
  })
  const imperial: Partial<Input> = {
    length: "3",
    width: "36",
    depth: "3",
    bag: "1.5",
    units: {
      ...example.units,
      length: "ft",
      width: "in",
      depth: "ft",
      bag: "ft³",
    },
  }
  const result = calc(imperial).result!
  expect(result.rows.map((r) => r.value)).toEqual([
    "764.5549",
    "27",
    "0.7646",
    "1",
  ])
  expect(result.order).toEqual({ bags: "18", left: "0 ft³" })
  const over = calc({ ...imperial, depth: "3.000000001" }).result!
  expect(over.order).toEqual({ bags: "19", left: "< 1.5 ft³" })
  expect(over.rows[1]?.value).toBe("> 27")
  const tiny = calc({ length: "0.001", width: "1", depth: "1" }).result!
  expect(tiny.rows[0]?.value).toBe("0.000001")
  expect(tiny.order?.left).toBe("< 40 L")
})

test("uses the frustum formula or a cylinder for straight sides", () => {
  const pots = calc({ shape: "pot", count: "3" }).result!
  expect(pots.rows[0]?.value).toBe("37.3064")
  expect(pots.order).toEqual({ bags: "1", left: "2.6936 L" })
  const straight = calc({
    shape: "pot",
    bottom: "",
    top: "20",
    depth: "10",
    bag: "",
  }).result!
  expect(straight.rows[0]?.value).toBe("3.1416")
  expect(straight.order).toBeUndefined()
})

test("validates only active measurements and keeps volume available without a valid bag", () => {
  expect(calc({ shape: "pot", bottom: "-5" }).result).toBeNull()
  expect(calc({ length: "" }).result).toBeNull()
  expect(calc({ count: "1.2", depth: "0", width: "1e3" }).errors).toEqual({
    count: "integer",
    depth: "positive",
    width: "positive",
  })
  expect(calc({ count: "10000" }).errors.count).toBe("integer")
  const local = calc(
    {
      length: "1,5",
      units: { ...example.units, length: "m" },
      bag: "bad",
      top: "0",
    },
    "de"
  )
  expect(local.errors).toEqual({ bag: "positive" })
  expect(local.result?.rows[2]?.value).toBe("0,3")
  expect(local.result?.order).toBeUndefined()
  expect(
    calc({ length: "0.1", width: "1", depth: "1" }).result?.rows[0]?.value
  ).toBe("0.0001")
})

test("switches shapes and units, copies current results, clears and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  expect(screen.getByText("0 L")).toBeTruthy()
  click(m.pot)
  fireEvent.change(screen.getByLabelText(m.bottom), {
    target: { value: "bad" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  fireEvent.change(screen.getByLabelText(m.bottom), { target: { value: "" } })
  fireEvent.change(screen.getByLabelText(m.bag + " · " + m.unit), {
    target: { value: "ft³" },
  })
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Volume per bag: 40 ft³\nBags to buy: 1")
    )
  )
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("240")).toBeTruthy()
  for (const key of [m.length, m.width, m.depth, m.bag, m.count]) {
    fireEvent.change(screen.getByLabelText(key), { target: { value: "" } })
  }
  expect(screen.getByText(m.example)).toBeTruthy()
})
