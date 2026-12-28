import { afterEach, expect, it } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

it("retains the motor while switching drives and lead methods", () => {
  render(<Client lang="en" messages={m} />)
  expect(screen.getByText("80")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.full), { target: { value: "400" } })
  click(m.screw)
  expect(screen.getByText("800")).toBeTruthy()
  click(m.derive)
  fireEvent.change(screen.getByLabelText(m.starts), { target: { value: "2" } })
  expect(screen.getByText("1600")).toBeTruthy()
  click(m.belt)
  expect(screen.getByText("160")).toBeTruthy()
  click(m.screw)
  expect(screen.getByText("1600")).toBeTruthy()
  expect(screen.getByRole("status").textContent).toBe(
    "Steps per millimeter 1600 Travel per revolution 4 mm"
  )
})

it("removes copy actions for invalid settings and focuses the first field on clear", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.micro), { target: { value: "0" } })
  expect(screen.getByRole("alert").textContent).toBe(m.integer)
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.full))
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("80")).toBeTruthy()
})
