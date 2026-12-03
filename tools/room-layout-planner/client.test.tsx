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

it("moves a furniture footprint by pointer and keeps position inputs in sync", () => {
  render(<RoomLayoutPlanner messages={messages} lang="en" />)
  const plan = screen.getByRole("img", { name: messages.plan })
  const capture = vi.fn()
  Object.defineProperties(plan, {
    getScreenCTM: { value: () => new DOMMatrix() },
    setPointerCapture: { value: capture },
  })
  const bed = Array.from(plan.querySelectorAll("g > title")).find((title) =>
    title.textContent.startsWith("Bed ·")
  )!.parentElement!
  fireEvent.pointerDown(bed, {
    pointerId: 2,
    button: 0,
    clientX: 90,
    clientY: 70,
  })
  fireEvent.pointerMove(plan, { pointerId: 2, clientX: 300, clientY: 190 })
  fireEvent.lostPointerCapture(plan, { pointerId: 2 })
  expect(capture).toHaveBeenCalledWith(2)
  expect(screen.getByText("Bed overlaps the walkway guide.")).toBeTruthy()
  const panel = within(
    screen
      .getByRole("heading", { name: messages.furniture })
      .closest("section")!
  )
  const position = panel.getByLabelText(messages.x) as HTMLInputElement
  expect(Number(position.value)).toBeGreaterThan(190)
  fireEvent.pointerMove(plan, { pointerId: 2, clientX: 10, clientY: 10 })
  expect(Number(position.value)).toBeGreaterThan(190)
})

it("updates room dimensions and reports when their changes affect clearances", () => {
  render(<RoomLayoutPlanner messages={messages} lang="en" />)
  const room = within(
    screen.getByRole("heading", { name: messages.room }).closest("section")!
  )
  const depth = room.getAllByLabelText(messages.depth)[0]!
  fireEvent.change(depth, { target: { value: "70" } })
  fireEvent.keyDown(depth, { key: "Enter" })
  fireEvent.blur(depth)
  expect(screen.getByText("Wall blocks the door swing.")).toBeTruthy()
  expect(
    screen.getByText("Walkway guide extends past the room walls.")
  ).toBeTruthy()
  const guide = within(
    screen
      .getByText(messages.walkway, { selector: "summary" })
      .closest("details")!
  )
  enter(guide.getByLabelText(messages.width), "40")
  enter(guide.getByLabelText(messages.depth), "20")
  enter(guide.getByLabelText(messages.x), "40")
  enter(guide.getByLabelText(messages.y), "40")
  expect(screen.getByText("Door overlaps the walkway guide.")).toBeTruthy()
})
