// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: () => null,
}))

afterEach(cleanup)

test("opens the example and switches the inspected feature", () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(screen.getByText("1898")).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox", { name: messages.features }), {
    target: { value: "1" },
  })
  expect(screen.queryByText("1898")).toBeNull()
})

test("shows distinct feedback for unusable and empty files", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector('input[type="file"]')!
  fireEvent.change(input, {
    target: { files: [new File(["<not-kml/>"], "wrong.kml")] },
  })
  expect((await screen.findByRole("alert")).textContent).toBe(messages.invalid)

  fireEvent.change(input, {
    target: { files: [new File(["<kml/>"], "empty.kml")] },
  })
  expect(await screen.findByText(messages.noGeometry)).toBeTruthy()
})
