// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: () => <div>Map preview</div>,
}))
afterEach(cleanup)

const input = () => screen.getByRole("textbox", { name: messages.input })
const calculate = () => screen.getByRole("button", { name: messages.calculate })
const result = (label: string) => screen.getByRole("status", { name: label })

test("opens the example then measures an edited point list in separate area and length units", () => {
  render(<Client messages={messages} lang="en" />)
  expect(calculate()).toHaveProperty("disabled", true)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(screen.getByText("Map preview")).toBeTruthy()
  expect(result(messages.area).textContent).toBe("1,095.799")

  fireEvent.change(input(), { target: { value: "0,0\n0,1\n1,1\n1,0" } })
  expect(screen.queryByText("Map preview")).toBeNull()
  fireEvent.click(calculate())
  expect(result(messages.area).textContent).toBe("12,308.78")
  expect(result(messages.perimeter).textContent).toBe("443.7709")
  fireEvent.change(screen.getByRole("combobox", { name: messages.areaUnit }), {
    target: { value: "ha" },
  })
  fireEvent.change(
    screen.getByRole("combobox", { name: messages.perimeterUnit }),
    { target: { value: "mi" } }
  )
  expect(result(messages.area).textContent).toBe("1,230,878")
  expect(result(messages.perimeter).textContent).toBe("275.7465")
  fireEvent.change(input(), { target: { value: "0,0\n0,2\n1,2\n1,0" } })
  fireEvent.click(calculate())
  expect(
    screen.getByRole("combobox", { name: messages.areaUnit })
  ).toHaveProperty("value", "ha")
  expect(
    screen.getByRole("combobox", { name: messages.perimeterUnit })
  ).toHaveProperty("value", "mi")
})

test("clears old measurements while reading and leaves a newer edit in control", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const example = screen.getByRole("button", { name: messages.example })
  fireEvent.click(example)
  let finish!: (text: string) => void
  const slow = new Promise<string>((resolve) => {
    finish = resolve
  })
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [{ text: () => slow }] },
  })
  expect(screen.getByRole("status").textContent).toBe(messages.reading)
  expect(screen.queryByText("Map preview")).toBeNull()
  fireEvent.change(input(), { target: { value: "0,0\n0,1\n1,1\n1,0" } })
  fireEvent.click(calculate())
  await act(async () => finish("old file results"))
  expect(result(messages.area).textContent).toBe("12,308.78")
})

test("recovers after an invalid coordinate list and can load a GeoJSON file", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  fireEvent.change(input(), { target: { value: "no coordinates" } })
  fireEvent.click(calculate())
  expect(screen.getByRole("alert").textContent).toBe(messages.invalid)
  const filePicker = container.querySelector("input[type=file]")!
  const data = JSON.stringify({
    type: "Polygon",
    coordinates: [
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
        [0, 0],
      ],
    ],
  })
  fireEvent.change(filePicker, {
    target: { files: [{ text: async () => data }] },
  })
  expect(await screen.findByText("Map preview")).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
  expect(input()).toHaveProperty("value", data)
})
