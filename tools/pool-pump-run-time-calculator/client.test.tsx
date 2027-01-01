import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example, type Settings } from "./core/pump"

afterEach(cleanup)
function solve(p: Partial<Settings>, lang = "en") {
  return calculate({ ...example, ...p }, lang).result
}
test("calculates exact minute boundaries and scales daily targets", () => {
  const us = {
    volume: "15000",
    volumeUnit: "US gal",
    flow: "40",
    flowUnit: "US gal/min",
  } as const
  expect(solve(us)?.minutes.toNumber()).toBe(375)
  expect(solve({ ...us, volume: "15000.0001" })?.minutes.toNumber()).toBe(376)
  expect(
    solve({ volume: "４８", target: "1,5" }, "de")?.minutes.toNumber()
  ).toBe(540)
  expect(solve({ flow: "2" })?.over).toBe(false)
  expect(solve({ flow: "1.9999" })?.over).toBe(true)
  expect(solve({ volume: "0.0001", flow: "5000" })?.minutes.toNumber()).toBe(1)
})
test("subtracts only the volume moved in the fixed interval", () => {
  const r = solve({
    fixed: true,
    second: "200",
    secondUnit: "L/min",
    minutes: "",
  })
  expect(r?.left.toNumber()).toBe(24)
  expect(r?.total.toNumber()).toBe(300)
  expect(
    solve({
      fixed: true,
      hours: "",
      minutes: "1",
      second: "2400000",
      secondUnit: "L/h",
    })?.minutes.toNumber()
  ).toBe(60)
  expect(solve({ fixed: true, hours: "24" })?.met).toBe(true)
  for (const p of [
    { hours: "24", minutes: "1" },
    { hours: "25" },
    { hours: "0" },
    { hours: "", minutes: "0" },
    { hours: "", minutes: "" },
    { minutes: "60" },
    { hours: "0.5" },
    { second: "" },
    { target: "" },
    { flow: "" },
    { volume: "" },
    { flow: "-4" },
    { flow: "1e5" },
    { target: "101" },
    { volume: "9".repeat(25) },
  ])
    expect(solve({ ...p, fixed: true })).toBeNull()
})
test("updates the timer, validates inputs and clears optional settings", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const toggle = () => fireEvent.click(screen.getByRole("checkbox"))
  toggle()
  expect(screen.getByText("3 h 0 min")).toBeTruthy()
  expect(screen.getByText("5 h 0 min")).toBeTruthy()
  edit(m.hours, "5")
  expect(screen.getByText(m.met)).toBeTruthy()
  edit(m.minutes, "60")
  expect(screen.getByText(m.timeError)).toBeTruthy()
  const invalid = (name: string) =>
    screen.getByLabelText(name).getAttribute("aria-invalid")
  expect(invalid(m.hours)).toBe("false")
  expect(invalid(m.minutes)).toBe("true")
  edit(m.hours, "24")
  edit(m.minutes, "1")
  expect(invalid(m.hours)).toBe("true")
  expect(invalid(m.minutes)).toBe("true")
  toggle()
  edit(m.flowUnit, "L/min")
  edit(m.flow, "1")
  expect(screen.getByText(m.over)).toBeTruthy()
  edit(m.target, "0")
  edit(m.volume, "0")
  expect(screen.getByText(m.positive)).toBeTruthy()
  expect(screen.getByText(m.targetError)).toBeTruthy()
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  toggle()
  edit(m.second, "15")
  fireEvent.click(button(m.clear))
  fireEvent.click(button(m.example))
  expect(document.activeElement).toBe(screen.getByLabelText(m.volume))
  cleanup()
  render(<Client lang="ar" messages={m} />)
  edit(m.volume, "0.0001")
  expect(screen.getByText("0 h 1 min", { selector: "strong" })).toBeTruthy()
})
test("identifies missing fixed settings and keeps decimal precision for large volumes", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("checkbox"))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  edit(m.hours, "")
  edit(m.minutes, "")
  edit(m.second, "")
  expect(screen.getByText(m.second + " · " + m.scheduled)).toBeTruthy()
  edit(m.volumeUnit, "L")
  edit(m.second, "\u202e100000000")
  edit(m.hours, "23")
  edit(m.minutes, "59")
  expect(screen.getByText("2,398,333,333,333.3333 L")).toBeTruthy()
})
