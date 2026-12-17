import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import cities from "@workspace/ui/time-zone-cities"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("updates overlap as a third location is added or removed", async () => {
  render(<Client lang="en" messages={m} cityNames={cities.en} />)
  fireEvent.change(screen.getByLabelText(m.date), {
    target: { value: "2026-11-30" },
  })
  expect(screen.getByRole("button", { name: m.copy })).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.addZone }))
  const search = screen.getByRole("searchbox", { name: m.searchZone })
  fireEvent.change(search, { target: { value: "Tokyo" } })
  fireEvent.keyDown(search, { key: "Enter" })
  expect(screen.getByRole("group", { name: "Tokyo" })).toBeTruthy()
  expect(screen.getByRole("status").textContent).toBe(m.noOverlap)
  expect(screen.queryByRole("button", { name: m.copy })).toBeNull()

  fireEvent.click(
    screen.getByRole("button", {
      name: m.removeZone.replace("{zone}", "Tokyo"),
    })
  )
  expect(screen.getByRole("button", { name: m.copy })).toBeTruthy()
  const london = screen.getByRole("group", { name: "London" })
  fireEvent.change(within(london).getByLabelText(m.workEnd), {
    target: { value: "09:00" },
  })
  expect(screen.getByRole("status").textContent).toBe(m.invalidHours)
})
