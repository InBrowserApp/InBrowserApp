import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import FourierWaveformSynthesizer from "./client"
import messages from "./messages/en.json"

const button = (name: string) => screen.getByRole("button", { name })
const slider = (name: string) =>
  screen.getByRole("slider", { name }) as HTMLInputElement

function setup() {
  return render(
    <FourierWaveformSynthesizer language="en" messages={messages} />
  )
}

function mockAudio(
  options: { reject?: boolean; missingOscillator?: boolean } = {}
) {
  const frequency = { value: 440, setTargetAtTime: vi.fn() }
  const clock = {
    currentTime: 4,
    resume: options.reject
      ? vi.fn().mockRejectedValue(new Error("audio ended"))
      : vi.fn().mockResolvedValue(undefined),
    close: vi.fn().mockResolvedValue(undefined),
    createPeriodicWave: vi.fn(),
    destination: {},
    createOscillator() {
      if (options.missingOscillator) throw new Error("audio unavailable")
      return oscillator
    },
    createGain() {
      return level
    },
  }
  const oscillator = {
    frequency,
    start: vi.fn(),
    setPeriodicWave: vi.fn(),
    connect: vi.fn((next: unknown) => next),
  }
  const level = {
    gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() },
    connect: vi.fn(),
  }
  vi.stubGlobal(
    "AudioContext",
    class {
      constructor() {
        return clock
      }
    }
  )
  return { clock, oscillator, frequency }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("sets presets and makes independent live amplitude, phase and pitch edits", () => {
  const { container } = setup()
  const points = () =>
    container.querySelector("polyline")?.getAttribute("points")
  expect(button(messages.square).getAttribute("aria-pressed")).toBe("true")
  const initial = points()
  fireEvent.click(button(messages.sine))
  expect(points()).not.toBe(initial)
  const thirdAmplitude = slider("Amplitude of harmonic 3")
  const thirdPhase = slider("Phase of harmonic 3")
  expect(thirdAmplitude.value).toBe("0")
  fireEvent.change(thirdAmplitude, { target: { value: "40" } })
  expect(thirdAmplitude.getAttribute("aria-valuetext")).toBe("40%")
  expect(button(messages.sine).getAttribute("aria-pressed")).toBe("false")
  const beforePhase = points()
  fireEvent.change(thirdPhase, { target: { value: "180" } })
  expect(thirdPhase.getAttribute("aria-valuetext")).toBe("180°")
  expect(points()).not.toBe(beforePhase)
  const beforePitch = points()
  fireEvent.change(slider(messages.fundamental), { target: { value: "330" } })
  expect(screen.getByText("990 Hz")).toBeDefined()
  expect(points()).toBe(beforePitch)
})

it("updates one audible oscillator from current coefficients and releases it on stop or unmount", async () => {
  const { clock, oscillator, frequency } = mockAudio()
  const view = setup()
  await act(async () => fireEvent.click(button(messages.play)))
  expect(oscillator.start).toHaveBeenCalledOnce()
  expect(clock.createPeriodicWave).toHaveBeenLastCalledWith(
    expect.any(Float32Array),
    expect.any(Float32Array),
    { disableNormalization: true }
  )
  fireEvent.click(button(messages.sine))
  fireEvent.change(slider(messages.fundamental), { target: { value: "440" } })
  expect(clock.createPeriodicWave.mock.lastCall?.[1][1]).toBeCloseTo(1)
  expect(frequency.setTargetAtTime).toHaveBeenLastCalledWith(440, 4, 0.01)
  expect(oscillator.start).toHaveBeenCalledOnce()
  fireEvent.click(button(messages.stop))
  expect(clock.close).toHaveBeenCalledOnce()
  await act(async () => fireEvent.click(button(messages.play)))
  view.unmount()
  expect(clock.close).toHaveBeenCalledTimes(2)
})

it.each([{ reject: true }, { missingOscillator: true }])(
  "reports audio errors and keeps the current preset %o",
  async (options) => {
    const { clock } = mockAudio(options)
    setup()
    fireEvent.click(button(messages.triangle))
    await act(async () => fireEvent.click(button(messages.play)))
    expect(screen.getByRole("alert").textContent).toBe(messages.audioError)
    expect(button(messages.triangle).getAttribute("aria-pressed")).toBe("true")
    expect(clock.close).toHaveBeenCalledOnce()
  }
)
