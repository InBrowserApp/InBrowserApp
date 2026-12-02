import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import ExposureTrianglePractice from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function practice() {
  render(
    <ExposureTrianglePractice
      messages={messages}
      lang="en"
      images={{
        sports: "/sports.webp",
        portrait: "/portrait.webp",
        night: "/night.webp",
      }}
    />
  )
}

function choose(field: string, option: string) {
  fireEvent.keyDown(screen.getByRole("combobox", { name: field }), {
    key: "Enter",
  })
  fireEvent.keyDown(screen.getByRole("option", { name: option }), {
    key: "Enter",
  })
}

function check() {
  fireEvent.click(screen.getByRole("button", { name: messages.check }))
}

test("follows the meter while correcting and checking the outdoor exercise", () => {
  practice()
  const meter = screen.getByRole("meter", { name: messages.meter })
  expect(meter.getAttribute("aria-valuetext")).toBe("+1.1 EV")
  check()
  expect(screen.getByText(messages.adjustExposure)).toBeTruthy()

  choose(messages.aperture, "f/8")
  choose(messages.shutter, "1/500 s")
  expect(meter.getAttribute("aria-valuetext")).toBe("0 EV")
  expect(screen.queryByText(messages.adjustExposure)).toBeNull()
  check()
  expect(screen.getByText(messages.success)).toBeTruthy()
})

test("requires low ISO for the night scene even when the meter matches", () => {
  practice()
  choose(messages.scene, messages.exercises.night.title)
  expect(
    screen
      .getByRole("img", { name: messages.exercises.night.imageAlt })
      .getAttribute("src")
  ).toBe("/night.webp")
  check()
  expect(screen.getByText(messages.adjustTechnique)).toBeTruthy()

  choose(messages.iso, "400")
  choose(messages.shutter, "1/8 s")
  check()
  expect(screen.getByText(messages.success)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.reset }))
  expect(screen.queryByText(messages.success)).toBeNull()
  expect(
    screen.getByRole("combobox", { name: messages.iso }).textContent
  ).toContain("1600")
})
