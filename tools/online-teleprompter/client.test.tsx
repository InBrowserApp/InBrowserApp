import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import OnlineTeleprompter from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const adjust = (name: string, value: number) =>
  fireEvent.change(screen.getByRole("slider", { name }), { target: { value } })

function setup() {
  let next: FrameRequestCallback | undefined
  let resize: () => void
  const disconnect = vi.fn()
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        resize = callback
      }
      observe() {}
      disconnect = disconnect
    }
  )
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    next = callback
    return 1
  })
  vi.stubGlobal("cancelAnimationFrame", () => {
    next = undefined
  })
  const { unmount } = render(<OnlineTeleprompter language="en" messages={m} />)
  const script = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: m.script,
  })
  const frame = (time: number) =>
    act(() => {
      const cb = next
      next = undefined
      cb?.(time)
    })
  function open() {
    click(m.example)
    click(m.open)
    const view = screen.getByRole("region", { name: m.script })
    Object.defineProperties(view, {
      scrollHeight: { value: 1200, configurable: true },
      clientHeight: { value: 600, configurable: true },
    })
    resize()
    return view
  }
  return { script, open, frame, resize: () => resize(), unmount, disconnect }
}

test("opens on the first line, mirrors the script only, and keeps the draft on exit", async () => {
  const { script, open, frame } = setup()
  expect(button(m.open).disabled).toBe(true)
  fireEvent.change(script, { target: { value: " \n " } })
  expect(button(m.open).disabled).toBe(true)
  click(m.clear)
  const view = open()
  const dialog = screen.getByRole<HTMLDialogElement>("dialog", {
    name: m.reader,
  })
  expect(script.value).toBe(m.sample)
  expect(view.textContent).toBe(m.sample)
  frame(500)
  expect(view.scrollTop).toBe(0)
  click(m.mirror)
  expect(button(m.mirror).getAttribute("aria-pressed")).toBe("true")
  expect(view.querySelector<HTMLElement>('[dir="auto"]')!.style.transform).toBe(
    "scaleX(-1)"
  )
  expect(button(m.mirror).closest('[style*="scaleX"]')).toBeNull()
  click(m.play)
  frame(10)
  frame(1010)
  click(m.exit)
  expect(dialog.open).toBe(false)
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  expect(script.value).toBe(m.sample)
  click(m.open)
  expect(view.scrollTop).toBe(0)
  expect(button(m.play)).toBeTruthy()
})

test.each([30, 60, 120, 144])(
  "advances by elapsed time at %i Hz and keeps subpixel increments",
  (fps) => {
    const { open, frame } = setup()
    const view = open()
    click(m.play)
    for (let i = 0; i <= fps; i++) frame((i / fps) * 1000)
    expect(view.scrollTop).toBeCloseTo(36)
    click(m.pause)
    frame(2000)
    expect(view.scrollTop).toBeCloseTo(36)
    click(m.play)
    frame(3000)
    frame(3500)
    expect(view.scrollTop).toBeCloseTo(54)
    adjust(m.speed, 10)
    frame(3600)
    frame(4600)
    expect(view.scrollTop).toBeCloseTo(126)
  }
)

test("manual scrolling, font changes and rotation keep the reading position", () => {
  vi.stubGlobal("innerWidth", 375)
  const { open, resize, frame } = setup()
  const view = open()
  expect(
    screen.getByRole<HTMLInputElement>("slider", { name: m.size }).value
  ).toBe("32")
  click(m.play)
  frame(0)
  frame(1000)
  expect(view.scrollTop).toBeCloseTo(24)
  fireEvent.scroll(view)
  fireEvent.wheel(view)
  expect(button(m.play)).toBeTruthy()
  view.scrollTop = 200
  fireEvent.scroll(view)
  adjust(m.size, 54)
  Object.defineProperty(view, "scrollHeight", { value: 1800 })
  resize()
  expect(view.scrollTop).toBeCloseTo(400)
  Object.defineProperty(view, "scrollHeight", { value: 900 })
  view.scrollTop = 300
  fireEvent.scroll(view)
  resize()
  expect(view.scrollTop).toBeCloseTo(100)
  click(m.play)
  frame(0)
  frame(2000)
  expect(view.scrollTop).toBeCloseTo(181)
  fireEvent.pointerDown(view)
  expect(button(m.play)).toBeTruthy()
  click(m.restart)
  expect(view.scrollTop).toBe(0)
})

test("supports the space bar, pauses for keyboard navigation and stops at the end", () => {
  const { open, frame } = setup()
  const view = open()
  fireEvent.keyDown(view, { key: " " })
  fireEvent.keyDown(view, { key: " ", repeat: true })
  fireEvent.keyDown(view, { key: "q" })
  expect(button(m.pause)).toBeTruthy()
  fireEvent.keyDown(view, { key: "ArrowDown" })
  expect(button(m.play)).toBeTruthy()
  view.scrollTop = 590
  fireEvent.scroll(view)
  click(m.play)
  frame(0)
  frame(1000)
  expect(view.scrollTop).toBe(600)
  expect(button(m.play)).toBeTruthy()
  click(m.play)
  expect(view.scrollTop).toBe(0)
  frame(2000)
  frame(3000)
  expect(view.scrollTop).toBeCloseTo(36)
  click(m.restart)
  expect(button(m.play)).toBeTruthy()
  expect(view.scrollTop).toBe(0)
})

test("stops on a hidden tab or closed view and disconnects the observer", () => {
  const { open, frame, unmount, disconnect } = setup()
  const view = open()
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false)
  click(m.play)
  frame(0)
  fireEvent(document, new Event("visibilitychange"))
  frame(1000)
  hidden.mockReturnValue(true)
  fireEvent(document, new Event("visibilitychange"))
  frame(3000)
  expect(view.scrollTop).toBeCloseTo(36)
  expect(button(m.play)).toBeTruthy()
  hidden.mockReturnValue(false)
  click(m.play)
  Object.defineProperty(view, "scrollHeight", { value: 600 })
  frame(3100)
  expect(button(m.play)).toBeTruthy()
  fireEvent.scroll(view)
  unmount()
  expect(disconnect).toHaveBeenCalledOnce()
})

test("releases a late screen wake lock after pausing and plays if a request is denied", async () => {
  let grant!: (value: { release: () => Promise<void> }) => void
  const lock = new Promise((resolve) => {
    grant = resolve
  })
  const release = vi.fn().mockResolvedValue(undefined)
  const request = vi
    .fn()
    .mockReturnValueOnce(lock)
    .mockRejectedValue(new Error("Denied"))
  Object.defineProperty(navigator, "wakeLock", {
    value: { request },
    configurable: true,
  })
  try {
    const { open, frame } = setup()
    const view = open()
    expect(request).not.toHaveBeenCalled()
    click(m.play)
    expect(request).toHaveBeenCalledWith("screen")
    click(m.pause)
    grant({ release })
    await vi.waitFor(() => expect(release).toHaveBeenCalledOnce())
    click(m.play)
    frame(0)
    frame(2000)
    expect(view.scrollTop).toBeCloseTo(72)
  } finally {
    Reflect.deleteProperty(navigator, "wakeLock")
  }
})

test("keeps the cued passage in place when later paragraphs wrap differently", () => {
  const { open, resize } = setup()
  const view = open()
  const node = view.querySelector("[dir=auto]")!.firstChild!
  const offset = m.sample.indexOf("Notice the shadow")
  const caret = vi.fn(() => ({ offsetNode: node, offset }))
  Object.defineProperty(document, "caretPositionFromPoint", {
    value: caret,
    configurable: true,
  })
  const marker = view.nextElementSibling!
  vi.spyOn(marker, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 180, 400, 40)
  )
  const measure = vi.fn(function (this: Range) {
    expect(this.startContainer).toBe(node)
    expect(this.startOffset).toBe(offset)
    expect(this.endOffset).toBe(offset + 1)
    return new DOMRect(80, 230, 16, 20)
  })
  Object.defineProperty(Range.prototype, "getBoundingClientRect", {
    value: measure,
    configurable: true,
  })
  try {
    view.scrollTop = 240
    fireEvent.scroll(view)
    fireEvent.scroll(view)
    expect(caret).toHaveBeenCalledTimes(1)
    expect(caret).toHaveBeenCalledWith(200, 200)
    Object.defineProperty(view, "scrollHeight", { value: 1600 })
    resize()
    expect(view.scrollTop).toBe(280)
    measure.mockReturnValueOnce(new DOMRect())
    Object.defineProperty(view, "scrollHeight", { value: 1100 })
    resize()
    expect(view.scrollTop).toBe(140)
    click(m.restart)
    resize()
    expect(view.scrollTop).toBe(0)
  } finally {
    Reflect.deleteProperty(document, "caretPositionFromPoint")
    Reflect.deleteProperty(Range.prototype, "getBoundingClientRect")
  }
})
