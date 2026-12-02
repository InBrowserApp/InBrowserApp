import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import FocalLengthSimulator from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

test("updates the simulated crop and angles when choosing lenses and sensors", () => {
  render(
    <FocalLengthSimulator
      messages={messages}
      lang="en"
      scene="/landscape.webp"
    />
  )
  const preview = screen.getByRole("img", {
    name: messages.sceneAlt,
  }) as HTMLImageElement
  expect(preview.style.width).toBe("200%")
  expect(screen.getByText("73.7°")).toBeTruthy()

  fireEvent.click(screen.getByRole("button", { name: "50 mm" }))
  expect(
    screen
      .getByRole("slider", { name: messages.focalLength })
      .getAttribute("aria-valuenow")
  ).toBe("50")
  expect(parseFloat(preview.style.width)).toBeCloseTo(416.67, 2)
  expect(screen.getByText("39.6°")).toBeTruthy()

  fireEvent.keyDown(screen.getByRole("combobox", { name: messages.sensor }), {
    key: "Enter",
  })
  const smallerFormat = screen.getByRole("option", {
    name: messages.formats.microFourThirds,
  })
  fireEvent.keyDown(smallerFormat, { key: "Enter" })
  expect(parseFloat(preview.style.width)).toBeGreaterThan(800)
  expect(screen.getByText("19.6°")).toBeTruthy()
  expect(screen.getByText("100 mm")).toBeTruthy()
})
