// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, it, vi } from "vitest"
import { utils, write } from "xlsx"
import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: ({
    onSelect,
    labels,
  }: {
    onSelect: (index: number) => void
    labels: ReadonlyMap<number, string>
  }) => (
    <button type="button" onClick={() => onSelect(0)}>
      {labels.get(0) ?? "Unnamed marker"}
    </button>
  ),
}))

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it("opens the example, inspects a point, and clears a conflicting selection", async () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const latitude = screen.getByRole("combobox", { name: messages.latitude })
  const longitude = screen.getByRole("combobox", { name: messages.longitude })
  const label = screen.getByRole("combobox", { name: messages.labelColumn })
  expect(document.activeElement).toBe(latitude)
  expect(latitude).toHaveProperty("value", "1")
  expect(longitude).toHaveProperty("value", "2")
  fireEvent.click(screen.getByRole("button", { name: "Lisbon" }))
  expect(screen.getByRole("status").textContent).toContain("38.7223°, -9.1393°")
  fireEvent.change(label, { target: { value: "-1" } })
  fireEvent.click(screen.getByRole("button", { name: "Unnamed marker" }))
  expect(screen.getByRole("status").textContent).not.toContain("Lisbon")
  fireEvent.change(longitude, { target: { value: "1" } })
  expect(screen.getByRole("status").textContent).toBe(
    messages.chooseCoordinates
  )
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
  fireEvent.change(longitude, { target: { value: "2" } })
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("points.geojson")
  expect(JSON.parse(await blob.text()).features[0]).toEqual({
    type: "Feature",
    geometry: { type: "Point", coordinates: [-9.1393, 38.7223] },
    properties: {
      Name: "Lisbon",
      Latitude: "38.7223",
      Longitude: "-9.1393",
      Country: "Portugal",
    },
  })
})

it("loads a real workbook and switches between worksheets with independent mapping", async () => {
  const workbook = utils.book_new()
  utils.book_append_sheet(workbook, utils.aoa_to_sheet([]), "Read me")
  utils.book_append_sheet(
    workbook,
    utils.aoa_to_sheet([
      ["X", "Y", "Label"],
      [23, -46, "Market"],
      [5, "none", "Incomplete"],
    ]),
    "Visits"
  )
  const bytes = write(workbook, {
    bookType: "xlsx",
    type: "array",
  }) as ArrayBuffer
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector('input[type="file"]')!
  fireEvent.change(input, {
    target: { files: [new File([bytes], "visits.xlsx")] },
  })
  const worksheet = await screen.findByRole("combobox", {
    name: messages.worksheet,
  })
  expect(worksheet).toHaveProperty("value", "1")
  expect(screen.getByRole("status").textContent).toBe(
    messages.chooseCoordinates
  )
  const latitude = screen.getByRole("combobox", { name: messages.latitude })
  const longitude = screen.getByRole("combobox", { name: messages.longitude })
  fireEvent.change(latitude, { target: { value: "1" } })
  fireEvent.change(longitude, { target: { value: "2" } })
  expect(screen.getByRole("status").textContent).toBe(messages.noValidRows)
  expect(
    screen.getByRole("button", { name: messages.download })
  ).toHaveProperty("disabled", true)
  fireEvent.change(longitude, { target: { value: "0" } })
  expect(screen.getByRole("button", { name: "Market" })).toBeDefined()
  expect(
    screen.getByRole("button", { name: messages.download })
  ).toHaveProperty("disabled", false)
  fireEvent.change(worksheet, { target: { value: "0" } })
  expect(screen.getByText(messages.emptySheet)).toBeDefined()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})

it("keeps the last usable file when a replacement cannot be read", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const input = container.querySelector('input[type="file"]')!
  const bad = new File([], "malformed.xlsx")
  fireEvent.change(input, { target: { files: [bad] } })
  expect(screen.getByText(messages.reading)).toBeDefined()
  expect(
    screen.getByRole("button", { name: messages.download })
  ).toHaveProperty("disabled", true)
  expect((await screen.findByRole("status")).textContent).toBe(messages.reading)
  await screen.findByText(messages.invalid)
  expect(screen.getByText("world-cities.csv")).toBeDefined()
  expect(
    screen.getByRole("button", { name: messages.download })
  ).toHaveProperty("disabled", false)
  const csv = new File(["lat,lng\n3,4"], "valid.csv")
  fireEvent.change(input, { target: { files: [csv] } })
  await screen.findByText("valid.csv")
  expect(screen.queryByText(messages.invalid)).toBeNull()
})

it("does not overwrite an example with an older file read", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector('input[type="file"]')!
  let finish!: (buffer: ArrayBuffer) => void
  const pending = new File([], "slow.csv")
  vi.spyOn(pending, "arrayBuffer").mockImplementation(
    () =>
      new Promise((resolve) => {
        finish = resolve
      })
  )
  fireEvent.change(input, { target: { files: [pending] } })
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  await act(async () => finish(new ArrayBuffer(0)))
  expect(screen.getByText("world-cities.csv")).toBeDefined()
  expect(screen.queryByRole("status")).toBeNull()
})
