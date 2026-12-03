import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import RoomLayoutPlanner from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

function enter(field: HTMLElement, value: string) {
  fireEvent.change(field, { target: { value } })
  fireEvent.blur(field)
}

it("adds, sizes, moves, rotates and removes furniture using form controls", () => {
  render(<RoomLayoutPlanner messages={messages} lang="en" />)
  expect(screen.getByText(messages.clear)).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox", { name: messages.furniture }), {
    target: { value: "custom" },
  })
  fireEvent.click(screen.getByRole("button", { name: messages.addFurniture }))
  const panel = within(
    screen
      .getByRole("heading", { name: messages.furniture })
      .closest("section")!
  )
  fireEvent.change(panel.getByLabelText(messages.name), {
    target: { value: "Sideboard" },
  })
  enter(panel.getByLabelText(messages.width), "120")
  enter(panel.getByLabelText(messages.depth), "35")
  enter(panel.getByLabelText(messages.x), "-5")
  expect(
    screen.getByText("Sideboard extends past the room walls.")
  ).toBeTruthy()
  fireEvent.click(panel.getByRole("button", { name: messages.rotate }))
  expect((panel.getByLabelText(messages.width) as HTMLInputElement).value).toBe(
    "35"
  )
  fireEvent.click(panel.getByRole("button", { name: messages.remove }))
  expect(
    screen.queryByText("Sideboard extends past the room walls.")
  ).toBeNull()
})

it("updates the door and walkway checks and downloads the measured SVG", async () => {
  render(<RoomLayoutPlanner messages={messages} lang="en" />)
  const door = within(
    screen.getByText(messages.door, { selector: "summary" }).closest("details")!
  )
  fireEvent.change(door.getByLabelText(messages.wall), {
    target: { value: "top" },
  })
  expect(screen.getByText("Bed blocks the door swing.")).toBeTruthy()
  fireEvent.click(door.getByRole("checkbox", { name: messages.showDoor }))
  expect(screen.queryByText("Bed blocks the door swing.")).toBeNull()

  const walkway = within(
    screen
      .getByText(messages.walkway, { selector: "summary" })
      .closest("details")!
  )
  enter(walkway.getByLabelText(messages.x), "20")
  expect(screen.getByText("Bed overlaps the walkway guide.")).toBeTruthy()
  fireEvent.click(walkway.getByRole("checkbox", { name: messages.showWalkway }))
  fireEvent.change(screen.getByLabelText(messages.units), {
    target: { value: "in" },
  })
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("room-layout.svg")
  expect(blob.type).toBe("image/svg+xml")
  expect(await blob.text()).toContain("177.17 in")
})
