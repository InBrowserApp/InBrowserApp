// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: ({
    onPosition,
  }: {
    onPosition?: (point: [number, number]) => void
  }) => (
    <button type="button" onClick={() => onPosition?.([-122, 37])}>
      Map position
    </button>
  ),
}))

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(cleanup)

it("edits and undoes coordinates in the imported example", () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const longitude = screen.getByRole("spinbutton", { name: messages.longitude })
  expect(longitude).toHaveProperty("value", "-122.452")
  fireEvent.change(longitude, { target: { value: "-190" } })
  fireEvent.click(screen.getByRole("button", { name: messages.apply }))
  expect(screen.getByText(messages.invalidPosition)).toBeDefined()
  fireEvent.change(longitude, { target: { value: "-122.4" } })
  fireEvent.click(screen.getByRole("button", { name: messages.apply }))
  expect(longitude).toHaveProperty("value", "-122.4")
  fireEvent.click(screen.getByRole("button", { name: messages.undo }))
  expect(longitude).toHaveProperty("value", "-122.452")
})

it("draws, deletes and downloads an empty feature collection", async () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.newMap }))
  fireEvent.click(screen.getByRole("button", { name: messages.point }))
  fireEvent.click(screen.getByRole("button", { name: "Map position" }))
  expect(
    screen.getByRole("option", { name: "Feature 1 · Point" })
  ).toBeDefined()
  fireEvent.click(screen.getByRole("button", { name: messages.deleteFeature }))
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("untitled-edited.geojson")
  expect(JSON.parse(await file.text())).toEqual({
    type: "FeatureCollection",
    features: [],
  })
})
