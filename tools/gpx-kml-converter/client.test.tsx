// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

it("uses the site's converter workflow to try, reverse, and recover", async () => {
  const { container } = render(<Client messages={messages} />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const kml = screen.getByRole<HTMLInputElement>("textbox", { name: "KML" })
  expect(kml.value).toContain("<gx:Track>")
  expect(
    screen.getByRole("button", { name: messages.download })
  ).toHaveProperty("disabled", false)
  fireEvent.click(screen.getByRole("button", { name: messages.swap }))
  expect(
    screen.getByRole<HTMLInputElement>("textbox", { name: "GPX" }).value
  ).toContain("<trkseg>")
  const picker = container.querySelector('input[type="file"]')!
  fireEvent.change(picker, {
    target: { files: [new File(["not GPX"], "bad.gpx")] },
  })
  await screen.findByText(messages.invalid)
  expect(
    screen.getByRole("button", { name: messages.download })
  ).toHaveProperty("disabled", true)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(kml.value).toContain("<Placemark>")
})
