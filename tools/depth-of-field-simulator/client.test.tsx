import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import DepthOfFieldSimulator from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

test("changes the depth of field and blur classification when stopping down", () => {
  render(<DepthOfFieldSimulator messages={messages} lang="en" />)

  expect(screen.getByText("3.53 m")).toBeTruthy()
  expect(screen.getByText("4.61 m")).toBeTruthy()
  expect(
    screen.getByRole("button", { name: /Background.*Outside sharpness range/ })
  ).toBeTruthy()
  fireEvent.keyDown(screen.getByRole("combobox", { name: messages.aperture }), {
    key: "Enter",
  })
  fireEvent.keyDown(screen.getByRole("option", { name: "f/11" }), {
    key: "Enter",
  })
  expect(screen.getByText("2.63 m")).toBeTruthy()
  expect(screen.getByText("8.36 m")).toBeTruthy()
  expect(
    screen.getByRole("button", { name: /Background.*In sharpness range/ })
  ).toBeTruthy()
})

test("focuses on a selected target and shows unbounded depth of field", () => {
  render(<DepthOfFieldSimulator messages={messages} lang="en" />)
  const focus = screen.getByRole("slider", { name: messages.focusDistance })
  const foreground = screen.getByRole("button", { name: /^Foreground/ })

  fireEvent.click(foreground)
  expect(focus.getAttribute("aria-valuenow")).toBe("2")
  expect(foreground.getAttribute("aria-pressed")).toBe("true")

  fireEvent.keyDown(focus, { key: "End" })
  expect(focus.getAttribute("aria-valuenow")).toBe("30")
  expect(screen.getAllByText(messages.infinity)).toHaveLength(2)
})

test("shows distinct limits and nonzero depth at close focus distances", () => {
  render(<DepthOfFieldSimulator messages={messages} lang="en" />)
  fireEvent.keyDown(
    screen.getByRole("slider", { name: messages.focalLength }),
    { key: "End" }
  )
  fireEvent.keyDown(
    screen.getByRole("slider", { name: messages.focusDistance }),
    { key: "Home" }
  )
  fireEvent.keyDown(screen.getByRole("combobox", { name: messages.aperture }), {
    key: "Enter",
  })
  fireEvent.keyDown(screen.getByRole("option", { name: "f/1.4" }), {
    key: "Enter",
  })

  expect(screen.getByText("299.97 mm")).toBeTruthy()
  expect(screen.getByText("300.03 mm")).toBeTruthy()
  expect(screen.getByText("0.06 mm")).toBeTruthy()
})
