import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import RhythmDictation from "./client"
import messages from "./messages/en.json"
import { queueRhythm } from "./playback"

vi.mock("./playback", () => ({ queueRhythm: vi.fn() }))

const button = (name: string) => screen.getByRole("button", { name })

function renderExercise() {
  vi.spyOn(Math, "random").mockReturnValue(0)
  return render(<RhythmDictation language="en" messages={messages} />)
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

it("checks a private answer, shows the solution on request and resets the next exercise", () => {
  renderExercise()
  expect(screen.queryByRole("region", { name: messages.solution })).toBeNull()
  fireEvent.click(button("Beat 1"))
  expect(button("Beat 1").getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(messages.check))
  expect(screen.getByRole("status").textContent).toBe("2 of 4 beats match.")
  expect(screen.getByRole("group", { name: "Beat 2, Try again" })).toBeDefined()
  fireEvent.click(button("Halfway through beat 1"))
  expect(screen.getByRole("status").textContent).toBe("")
  fireEvent.click(button("Beat 2"))
  fireEvent.click(button(messages.check))
  expect(screen.getByRole("status").textContent).toBe(messages.allCorrect)

  fireEvent.click(button(messages.show))
  const solution = screen.getByRole("region", { name: messages.solution })
  expect(
    within(solution).getByRole("img", { name: "Beat 1, Hit" })
  ).toBeDefined()
  expect(
    within(solution).getByRole("img", { name: "Beat 4, Silence" })
  ).toBeDefined()
  fireEvent.click(button(messages.hide))
  expect(screen.queryByRole("region", { name: messages.solution })).toBeNull()

  fireEvent.click(button(messages.newRhythm))
  expect(button("Beat 1").getAttribute("aria-pressed")).toBe("false")
  expect(screen.getByRole("status").textContent).toBe("")
})

it("replays the same exercise at the new tempo and closes completed or stopped playback", async () => {
  const close = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal(
    "AudioContext",
    class {
      currentTime = 0
      resume = vi.fn().mockResolvedValue(undefined)
      close = close
    }
  )
  renderExercise()
  await act(async () => fireEvent.click(button(messages.listen)))
  expect(queueRhythm).toHaveBeenLastCalledWith(
    expect.anything(),
    7,
    80,
    expect.any(Function)
  )
  expect(button(messages.stop)).toBeDefined()
  fireEvent.change(screen.getByRole("combobox", { name: messages.tempo }), {
    target: { value: "60" },
  })
  expect(close).toHaveBeenCalledTimes(1)
  await act(async () => fireEvent.click(button(messages.listen)))
  expect(queueRhythm).toHaveBeenLastCalledWith(
    expect.anything(),
    7,
    60,
    expect.any(Function)
  )
  fireEvent.click(button(messages.stop))
  expect(close).toHaveBeenCalledTimes(2)
  await act(async () => fireEvent.click(button(messages.listen)))
  const priorDone = vi.mocked(queueRhythm).mock.calls[1]![3]
  act(priorDone)
  expect(button(messages.stop)).toBeDefined()
  act(vi.mocked(queueRhythm).mock.lastCall![3])
  expect(button(messages.listen)).toBeDefined()
  expect(close).toHaveBeenCalledTimes(3)
})

it("reports a denied audio context and leaves the attempt intact", async () => {
  vi.stubGlobal(
    "AudioContext",
    class {
      constructor() {
        throw new Error("unavailable")
      }
    }
  )
  renderExercise()
  fireEvent.click(button("Beat 1"))
  await act(async () => fireEvent.click(button(messages.listen)))
  expect(screen.getByRole("alert").textContent).toBe(messages.audioError)
  expect(button("Beat 1").getAttribute("aria-pressed")).toBe("true")
})

it("does not schedule a stopped exercise while waiting for audio", async () => {
  let resume!: () => void
  vi.stubGlobal(
    "AudioContext",
    class {
      currentTime = 0
      resume = () =>
        new Promise<void>((resolve) => {
          resume = resolve
        })
      close = vi.fn().mockResolvedValue(undefined)
    }
  )
  const view = renderExercise()
  fireEvent.click(button(messages.listen))
  fireEvent.click(button(messages.stop))
  await act(async () => resume())
  expect(queueRhythm).not.toHaveBeenCalled()

  fireEvent.click(button(messages.listen))
  view.unmount()
  await act(async () => resume())
  expect(queueRhythm).not.toHaveBeenCalled()
})
