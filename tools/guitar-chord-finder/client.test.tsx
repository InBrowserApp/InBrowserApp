import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import GuitarChordFinder from "./client"
import messages from "./messages/en.json"

let container: HTMLDivElement
let root: Root

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(<GuitarChordFinder messages={messages} />))
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

function choose(control: HTMLSelectElement, value: string) {
  act(() => {
    control.value = value
    control.dispatchEvent(new Event("change", { bubbles: true }))
  })
}

function getPlayButton() {
  return container.querySelector<HTMLButtonElement>(
    "button[aria-label^='Hear chord']"
  )!
}

describe("guitar chord finder", () => {
  it("opens on C major and follows common chord and custom quality selections", () => {
    expect(container.querySelector("h2")?.textContent).toBe("C")
    expect(
      container.querySelector("[role=img]")?.getAttribute("aria-label")
    ).toContain("String 6, muted. String 5, fret 3, finger 3")

    const fButton = [...container.querySelectorAll("button")].find(
      (button) => button.textContent === "F"
    )!
    act(() => fButton.click())
    expect(fButton.getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector("h2")?.textContent).toBe("F")
    expect(
      container.querySelector("svg line[stroke-linecap=round]")
    ).not.toBeNull()

    const [root, quality] = container.querySelectorAll("select")
    choose(root!, "10")
    choose(quality!, "minor")
    expect(container.querySelector("h2")?.textContent).toBe("B♭m")
    expect(fButton.getAttribute("aria-pressed")).toBe("false")
  })

  it("reports a playback failure and plays the diagram on retry", async () => {
    const sampleRate = 8000
    const output = new Float32Array(sampleRate * 1.4)
    const played = vi.fn()
    const stopped = vi.fn()
    const closed = vi.fn().mockResolvedValue(undefined)
    const resume = vi
      .fn()
      .mockRejectedValueOnce(new Error("Playback temporarily unavailable"))
      .mockResolvedValue(undefined)
    class TestAudioContext {
      sampleRate = sampleRate
      destination = {}
      close = closed
      resume = resume
      createBuffer = () => ({ getChannelData: () => output })
      createBufferSource = () =>
        Object.assign(new EventTarget(), {
          connect: vi.fn(),
          start: played,
          stop: stopped,
        })
    }
    vi.stubGlobal("AudioContext", TestAudioContext)

    await act(async () => getPlayButton().click())
    expect(container.querySelector("[role=status]")?.textContent).toBe(
      messages.audioError
    )

    await act(async () => getPlayButton().click())
    expect(container.querySelector("[role=status]")).toBeNull()
    expect(played).toHaveBeenCalledTimes(1)
    expect(output.some((sample) => sample !== 0)).toBe(true)
    expect(Math.max(...output.map(Math.abs))).toBeLessThan(1)

    await act(async () => getPlayButton().click())
    expect(played).toHaveBeenCalledTimes(2)
    expect(stopped).toHaveBeenCalledTimes(1)
    act(() => root.render(null))
    expect(closed).toHaveBeenCalledTimes(1)
  })
})
