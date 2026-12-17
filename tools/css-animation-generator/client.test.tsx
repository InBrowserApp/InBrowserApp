import { cleanup, fireEvent, render, screen, act } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Generator from "./client"
import { cssFor, presets, frame } from "./core/motion"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
test("emits the same ordered transforms for CSS and the animation frames", () => {
  const to = { x: 20, y: -15, scale: 85, rotate: -90, opacity: 25 }
  expect(frame(to)).toEqual({
    transform: "translate(20px, -15px) rotate(-90deg) scale(0.85)",
    opacity: 0.25,
  })
  const css = cssFor({ ...presets.slide, to })
  expect(css).toContain("transform: " + frame(to).transform + ";")
  expect(css).toContain("opacity: 0.25;")
  expect(css).toContain("@media (prefers-reduced-motion: no-preference)")
  expect(css).toContain("800ms ease-out both;")
  expect(cssFor(presets.spin)).toContain("1500ms linear infinite both;")
  expect(cssFor(presets.pulse)).toContain(
    "900ms ease-in-out infinite alternate both;"
  )
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
function change(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}
function setup() {
  const { container, unmount } = render(<Generator messages={m} />)
  const effects: {
    onfinish: () => void
    pause: () => void
    play: () => void
    cancel: () => void
  }[] = []
  const animate = vi.fn(() => {
    const item = {
      pause: vi.fn(),
      play: vi.fn(),
      cancel: vi.fn(),
      onfinish: vi.fn(),
    }
    effects.push(item)
    return item
  })
  const tile = screen.getByRole("img").lastElementChild as HTMLElement
  Object.defineProperty(tile, "animate", { value: animate })
  return {
    effects,
    animate,
    tile,
    unmount,
    code: () => container.querySelector("code")!.textContent,
  }
}
test("supports pause, resume, restart and ignores obsolete completion handlers", () => {
  const { animate, effects, unmount } = setup()
  click(m.play)
  expect(animate).toHaveBeenCalledWith(
    [frame(presets.slide.from), frame(presets.slide.to)],
    {
      duration: 800,
      fill: "both",
      iterations: 1,
      direction: "normal",
      easing: "ease-out",
    }
  )
  click(m.pause)
  expect(effects[0]!.pause).toHaveBeenCalledOnce()
  click(m.resume)
  expect(effects[0]!.play).toHaveBeenCalledOnce()
  click(m.replay)
  expect(effects[0]!.cancel).toHaveBeenCalledOnce()
  act(() => effects[0]!.onfinish())
  click(m.pause)
  act(() => effects[1]!.onfinish())
  expect(screen.getByText(m.play)).toBeTruthy()
  unmount()
  expect(effects[1]!.cancel).toHaveBeenCalledOnce()
})
test("edits each endpoint and the timing independently, cancels playback on edits, and resets only the chosen preset", () => {
  const { code, tile, effects, animate } = setup()
  change(m.preset, "pulse")
  click(m.from)
  change(m.x, "30")
  change(m.opacity, "45")
  expect(tile.style.opacity).toBe("0.45")
  click(m.to)
  expect(tile.style.opacity).toBe("1")
  change(m.duration, "1300")
  change(m.easing, "ease-in")
  click(m.play)
  expect(animate).toHaveBeenCalledWith(
    expect.anything(),
    expect.objectContaining({
      iterations: Infinity,
      direction: "alternate",
      duration: 1300,
      easing: "ease-in",
    })
  )
  change(m.repeat, "loop")
  expect(effects[0]!.cancel).toHaveBeenCalledOnce()
  expect(code()).toContain("1300ms ease-in infinite both;")
  expect(code()).toContain("translate(30px, 0px)")
  click(m.reset)
  expect(code()).toBe(cssFor(presets.pulse))
})

test("keeps a movable outline for a transparent keyframe only while editing", () => {
  const { tile } = setup()
  const outline = tile.previousElementSibling as HTMLElement
  expect(screen.getByRole("button", { name: m.replay })).toHaveProperty(
    "disabled",
    true
  )
  click(m.from)
  change(m.x, "15")
  expect(tile.style.opacity).toBe("0")
  expect(outline.style.transform).toBe(tile.style.transform)
  click(m.play)
  expect(outline.style.transform).toBe("")
})
