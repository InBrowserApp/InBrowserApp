import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportPng } from "@workspace/ui/lib/svg-to-png"

import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("@workspace/ui/lib/svg-to-png", () => ({ exportPng: vi.fn() }))

let container: HTMLDivElement
let root: Root
let board: SVGSVGElement

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  vi.clearAllMocks()
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(<Client messages={m} />))
  board = container.querySelector<SVGSVGElement>('svg[role="group"]')!
  Object.assign(board, {
    getScreenCTM: () => new DOMMatrix(),
    setPointerCapture: vi.fn(),
  })
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

function button(name: string) {
  return [...container.querySelectorAll("button")].find((element) => {
    return (element.getAttribute("aria-label") ?? element.textContent) === name
  })!
}

function click(name: string) {
  act(() => button(name).click())
}

function parts(name: string) {
  return [...board.querySelectorAll<SVGGElement>(`g[aria-label="${name}"]`)]
}

function key(target: Element, key: string, modifiers?: KeyboardEventInit) {
  act(() => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, key, ...modifiers })
    )
  })
}

function pointer(
  target: Element,
  type: string,
  x: number,
  y: number,
  pointerId = 1
) {
  act(() => {
    target.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        button: 0,
        pointerId,
        clientX: x,
        clientY: y,
      })
    )
  })
}

function field(label: string) {
  return [...container.querySelectorAll("input")].find((input) =>
    input.closest("label")?.textContent?.startsWith(label)
  )!
}

function enter(input: HTMLInputElement, value: string) {
  act(() => {
    input.focus()
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value"
    )!.set!.call(input, value)
    input.dispatchEvent(new Event("input", { bubbles: true }))
  })
}

async function menu(trigger: string, item: string) {
  key(button(trigger), "Enter")
  const option = [
    ...document.querySelectorAll<HTMLElement>('[role="menuitem"]'),
  ].find((element) => element.textContent === item)!
  await act(async () => option.click())
}

test("opens with an editable example and supports keyboard undo, redo, and delete", () => {
  const lens = parts(m.converging)[0]!
  expect(board.querySelectorAll('g[role="button"]')).toHaveLength(3)
  expect(lens.getAttribute("aria-pressed")).toBe("true")
  act(() => lens.focus())
  key(lens, "ArrowRight", { shiftKey: true })
  expect(lens.getAttribute("transform")).toBe("translate(425 210) rotate(0)")
  key(lens, "Delete")
  expect(parts(m.converging)).toHaveLength(0)
  expect(document.activeElement).toBe(board)
  key(board, "z", { ctrlKey: true })
  expect(parts(m.converging)[0]!.getAttribute("transform")).toBe(
    "translate(425 210) rotate(0)"
  )
  click(m.undo)
  expect(parts(m.converging)[0]!.getAttribute("transform")).toBe(
    "translate(405 210) rotate(0)"
  )
  click(m.redo)
  expect(parts(m.converging)[0]!.getAttribute("transform")).toBe(
    "translate(425 210) rotate(0)"
  )
  key(board, "z", { ctrlKey: true, shiftKey: true })
  expect(parts(m.converging)).toHaveLength(0)
})

test("traces during a drag and commits only the move without overwriting a field edit", () => {
  const lens = parts(m.converging)[0]!
  enter(field(m.focalLength), "220")
  pointer(lens, "pointerdown", 405, 210)
  pointer(board, "pointermove", 454, 222)
  expect(lens.getAttribute("transform")).toBe("translate(454 222) rotate(0)")
  pointer(board, "pointerup", 460, 225)
  expect(field(m.focalLength).value).toBe("220")
  expect(lens.getAttribute("transform")).toBe("translate(460 225) rotate(0)")
  click(m.undo)
  expect(lens.getAttribute("transform")).toBe("translate(405 210) rotate(0)")
  expect(field(m.focalLength).value).toBe("220")
  click(m.undo)
  expect(field(m.focalLength).value).toBe("164")
})

test("taps and interrupted drags leave a component in its original position", () => {
  const screen = parts(m.screen)[0]!
  const position = screen.getAttribute("transform")
  pointer(screen, "pointerdown", 656, 210)
  pointer(board, "pointermove", 700, 220, 2)
  pointer(board, "pointerup", 658, 211)
  expect(screen.getAttribute("transform")).toBe(position)
  expect(button(m.undo).disabled).toBe(true)
  pointer(screen, "pointerdown", 656, 210)
  pointer(board, "pointermove", 700, 245)
  expect(screen.getAttribute("transform")).not.toBe(position)
  pointer(board, "pointercancel", 700, 245)
  expect(screen.getAttribute("transform")).toBe(position)
  pointer(board, "pointerdown", 20, 25)
  expect(screen.getAttribute("aria-pressed")).toBe("false")
  key(screen, " ")
  expect(screen.getAttribute("aria-pressed")).toBe("true")
})

test("places additional optics on a new plane and commits a signed focal length", () => {
  click(m.converging)
  expect(parts(m.converging)[1]!.getAttribute("transform")).toBe(
    "translate(435 210) rotate(0)"
  )
  click(m.diverging)
  const focal = field(m.focalLength)
  expect(focal.value).toBe("-164")
  enter(focal, "-240")
  key(focal, "Enter")
  expect(document.activeElement).toBe(focal)
  expect(focal.value).toBe("-240")
  click(m.undo)
  expect(focal.value).toBe("-164")
  enter(focal, "")
  key(focal, "Enter")
  expect(focal.value).toBe("-164")
  click(m.remove)
  expect(parts(m.diverging)).toHaveLength(0)
})

test("loads classroom and blank examples and offers both standalone download formats", async () => {
  await menu(m.examples, m.reflect)
  expect(parts(m.mirror)).toHaveLength(1)
  expect(board.textContent?.match(/55°/g)).toHaveLength(2)

  click(m.guides)
  expect(board.textContent).not.toContain("55°")
  click(m.grid)
  expect(board.querySelector("pattern")).toBeNull()
  await menu(m.download, m.downloadSvg)
  const [svg, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("ray-diagram.svg")
  expect(svg.type).toBe("image/svg+xml")
  const xml = await svg.text()
  expect(xml).toContain('viewBox="0 0 800 420"')
  expect(xml).toContain("<line")
  expect(xml).not.toContain("data-editor")
  expect(xml).not.toContain("<pattern")

  const png = new Blob([], { type: "image/png" })
  vi.mocked(exportPng).mockResolvedValueOnce(png)
  await menu(m.download, m.downloadPng)
  expect(downloadBlob).toHaveBeenLastCalledWith(png, "ray-diagram.png")
  vi.mocked(exportPng).mockRejectedValueOnce(new Error("Encoder unavailable"))
  await menu(m.download, m.downloadPng)
  expect(container.querySelector('[role="alert"]')?.textContent).toBe(
    m.downloadError
  )
  await menu(m.download, m.downloadSvg)
  expect(container.querySelector('[role="alert"]')).toBeNull()

  await menu(m.examples, m.blank)
  expect(container.textContent).toContain(m.emptyHint)
  expect(button(m.download).disabled).toBe(true)
  click(m.undo)
  expect(parts(m.mirror)).toHaveLength(1)
})

test("keeps the scene, settings, menus, and undo history in the fullscreen fallback", async () => {
  click(m.converging)
  click(m.grid)
  const lens = parts(m.converging)[1]!

  click(m.fullscreen)
  const editor = container.querySelector('[role="dialog"]')!
  expect(editor.contains(board)).toBe(true)
  expect(document.body.style.overflow).toBe("hidden")
  expect(document.activeElement).toBe(button(m.exitFullscreen))

  const lastAction = button(m.remove)
  act(() => lastAction.focus())
  key(lastAction, "Tab", { cancelable: true })
  expect(document.activeElement).toBe(button(m.examples))
  key(button(m.examples), "Tab", { shiftKey: true, cancelable: true })
  expect(document.activeElement).toBe(lastAction)

  key(button(m.download), "Enter")
  const item = editor.querySelector('[role="menuitem"]')!
  expect(item).not.toBeNull()
  key(item, "Escape", { cancelable: true })
  expect(button(m.exitFullscreen)).toBeDefined()
  await menu(m.download, m.downloadSvg)
  expect(downloadBlob).toHaveBeenCalledOnce()

  key(button(m.exitFullscreen), "Escape")
  expect(container.querySelector('[role="dialog"]')).toBeNull()
  expect(document.body.style.overflow).toBe("")
  expect(document.activeElement).toBe(button(m.fullscreen))
  expect(parts(m.converging)[1]).toBe(lens)
  expect(board.querySelector("pattern")).toBeNull()
  click(m.undo)
  expect(parts(m.converging)).toHaveLength(1)
})

test("uses native fullscreen when supported and follows browser exits", async () => {
  const editor = container.firstElementChild!
  let fullscreenElement: Element | null = null
  function change(element: Element | null) {
    fullscreenElement = element
    document.dispatchEvent(new Event("fullscreenchange"))
  }
  Object.defineProperty(document, "fullscreenElement", {
    configurable: true,
    get: () => fullscreenElement,
  })
  Object.defineProperty(document, "exitFullscreen", {
    configurable: true,
    value: vi.fn(async () => change(null)),
  })
  const requestFullscreen = vi.fn(async () => change(editor))
  Object.defineProperty(editor, "requestFullscreen", {
    value: requestFullscreen,
  })
  try {
    await act(async () => button(m.fullscreen).click())
    expect(document.fullscreenElement).toBe(editor)
    expect(button(m.exitFullscreen)).toBeDefined()
    expect(document.body.style.overflow).toBe("")
    await menu(m.examples, m.reflect)
    expect(parts(m.mirror)).toHaveLength(1)
    act(() => change(null))
    expect(button(m.fullscreen)).toBeDefined()
    expect(parts(m.mirror)).toHaveLength(1)
    await act(async () => button(m.fullscreen).click())
    await act(async () => button(m.exitFullscreen).click())
    expect(document.exitFullscreen).toHaveBeenCalledOnce()
    expect(container.querySelector('[role="dialog"]')).toBeNull()

    let finish!: () => void
    requestFullscreen.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          finish = () => {
            change(editor)
            resolve()
          }
        })
    )
    click(m.fullscreen)
    expect(document.fullscreenElement).toBeNull()
    expect(button(m.exitFullscreen)).toBeDefined()
    click(m.exitFullscreen)
    expect(document.body.style.overflow).toBe("")
    await act(async () => finish())
    expect(document.fullscreenElement).toBeNull()
    expect(document.exitFullscreen).toHaveBeenCalledTimes(2)
    expect(button(m.fullscreen)).toBeDefined()
  } finally {
    Reflect.deleteProperty(document, "fullscreenElement")
    Reflect.deleteProperty(document, "exitFullscreen")
  }
})
