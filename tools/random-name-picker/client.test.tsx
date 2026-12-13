import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { beforeEach, afterEach, expect, test, vi } from "vitest"
import RandomNamePicker from "./client"
import messages from "./messages/en.json"

const originalScroll = Element.prototype.scrollIntoView
beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn()
})
afterEach(() => {
  Element.prototype.scrollIntoView = originalScroll
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const roster = () => screen.getByRole<HTMLTextAreaElement>("textbox")

test("locks the roster until the wheel lands, then supports another draw", () => {
  const animation = { onfinish: () => {}, oncancel: () => {} }
  const animate = vi.fn().mockReturnValue(animation)
  Object.defineProperty(HTMLElement.prototype, "animate", {
    value: animate,
    configurable: true,
  })
  try {
    vi.stubGlobal("matchMedia", () => ({ matches: false }))
    render(<RandomNamePicker lang="en" messages={messages} />)
    expect(button(messages.spin).disabled).toBe(true)
    fireEvent.click(button(messages.example))
    fireEvent.click(button(messages.spin))
    expect(animate).toHaveBeenCalledTimes(1)
    expect(button(messages.spinning).disabled).toBe(true)
    expect(roster().readOnly).toBe(true)
    expect(screen.queryByText(messages.selected)).toBeNull()
    act(() => animation.onfinish())
    expect(roster().readOnly).toBe(false)
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
      block: "nearest",
    })
    expect(screen.getByText(messages.selected)).toBeTruthy()
    fireEvent.click(button(messages.again))
    act(() => animation.oncancel())
    animate.mockImplementationOnce(() => {
      throw new Error("Animation unavailable")
    })
    fireEvent.click(button(messages.again))
    expect(button(messages.again).disabled).toBe(false)
    expect(roster().readOnly).toBe(false)
    expect(screen.getByText(messages.selected)).toBeTruthy()
    fireEvent.click(button(messages.clear))
    expect(roster().value).toBe("")
    expect(screen.queryByText(messages.selected)).toBeNull()
  } finally {
    Reflect.deleteProperty(HTMLElement.prototype, "animate")
  }
})

test("reduced motion, exact removal, undo and copying the full result", async () => {
  const clipboard = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue()
  vi.stubGlobal("matchMedia", () => ({ matches: true }))
  render(<RandomNamePicker lang="en" messages={messages} />)
  const source = "  Kim\n\n Kim  "
  fireEvent.change(roster(), { target: { value: source } })
  fireEvent.click(button(messages.spin))
  fireEvent.click(button(messages.copy))
  await waitFor(() => expect(clipboard).toHaveBeenCalledWith("Kim"))
  fireEvent.click(button(messages.remove))
  expect(roster().value).toBe("Kim")
  fireEvent.click(button(messages.undo))
  expect(roster().value).toBe(source)
  fireEvent.change(roster(), { target: { value: "Alex" } })
  fireEvent.click(button(messages.spin))
  fireEvent.click(button(messages.remove))
  expect(roster().value).toBe("")
  expect(button(messages.spin).disabled).toBe(true)
  fireEvent.click(button(messages.undo))
  expect(roster().value).toBe("Alex")
})

test("keeps large rosters usable without crowding names on the wheel", () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }))
  render(<RandomNamePicker lang="en" messages={messages} />)
  fireEvent.change(roster(), {
    target: { value: Array(100).fill("Long choice").join("\n") },
  })
  fireEvent.click(button(messages.spin))
  expect(screen.getByText("Long choice")).toBeTruthy()
})
