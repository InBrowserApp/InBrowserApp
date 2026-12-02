import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import RubiksCubeAlgorithmAnimator from "./client"
import m from "./messages/en.json"

const viewer = vi.hoisted(() => ({
  fail: false,
  animateMove: vi.fn(),
  visualization: undefined as string | undefined,
  source: { alg: "", setup: "", speed: 1 },
}))

vi.mock("cubing/twisty", () => {
  function signal<T>(initial: T) {
    const listeners = new Set<(value: T) => void>()
    return {
      addFreshListener(listener: (value: T) => void) {
        listeners.add(listener)
        listener(initial)
      },
      removeFreshListener(listener: (value: T) => void) {
        listeners.delete(listener)
      },
      send(value: T) {
        for (const listener of listeners) listener(value)
      },
    }
  }

  class TwistyPlayer extends HTMLElement {
    #position = 0
    experimentalModel = {
      currentMoveInfo: signal({ patternIndex: 0, movesFinishing: [] }),
      playingInfo: signal({ playing: false }),
      indexer: {
        get: async () => ({
          indexToMoveStartTimestamp: (step: number) => step * 1000,
        }),
      },
    }
    controller = {
      animationController: {
        play: ({ direction }: { direction: number }) => {
          viewer.animateMove(direction)
          this.timestamp = (this.#position + direction) * 1000
        },
      },
    }

    constructor(config: { visualization: string }) {
      super()
      if (viewer.fail) throw new Error("Unavailable")
      viewer.visualization = config.visualization
    }

    set alg(text: string) {
      viewer.source.alg = text
    }
    set experimentalSetupAlg(text: string) {
      viewer.source.setup = text
    }
    set tempoScale(speed: number) {
      viewer.source.speed = speed
    }
    set timestamp(time: number) {
      this.#position = time / 1000
      this.experimentalModel.currentMoveInfo.send({
        patternIndex: this.#position,
        movesFinishing: [],
      })
    }

    jumpToStart() {
      this.timestamp = 0
      this.pause()
    }
    jumpToEnd() {
      this.timestamp = viewer.source.alg.split(" ").length * 1000
      this.pause()
    }
    play() {
      this.experimentalModel.playingInfo.send({ playing: true })
    }
    pause() {
      this.experimentalModel.playingInfo.send({ playing: false })
    }
  }

  customElements.define("fake-twisty-player", TwistyPlayer)
  return { TwistyPlayer }
})

beforeEach(() => {
  viewer.fail = false
  viewer.animateMove.mockClear()
  viewer.source = { alg: "", setup: "", speed: 1 }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function button(name: string) {
  return screen.getByRole("button", { name })
}

function click(name: string) {
  fireEvent.click(button(name))
}

async function setup() {
  render(<RubiksCubeAlgorithmAnimator messages={m} />)
  await waitFor(() =>
    expect((button(m.play) as HTMLButtonElement).disabled).toBe(false)
  )
  return {
    main: screen.getByLabelText<HTMLTextAreaElement>(m.algorithm),
    initial: screen.getByLabelText<HTMLTextAreaElement>(m.setup),
    progress: screen.getByRole<HTMLInputElement>("slider"),
  }
}

test("plays, pauses, steps, seeks, and restarts the cube example", async () => {
  const { progress } = await setup()
  expect(viewer.visualization).toBe("2D")
  expect(progress.value).toBe("0")
  fireEvent.change(screen.getByLabelText(m.speed), { target: { value: "0.5" } })
  expect(viewer.source.speed).toBe(0.5)
  click(m.next)
  expect(progress.value).toBe("1")
  click(m.previous)
  expect(progress.value).toBe("0")
  fireEvent.change(progress, { target: { value: "2" } })
  await waitFor(() => expect(progress.value).toBe("2"))
  fireEvent.change(progress, { target: { value: "0" } })
  expect(progress.value).toBe("0")
  fireEvent.change(progress, { target: { value: "4" } })
  expect(progress.value).toBe("4")
  click(m.play)
  expect(progress.value).toBe("0")
  expect(button(m.pause)).toBeTruthy()
  click(m.pause)
  expect(button(m.play)).toBeTruthy()
  click(m.next)
  click(m.restart)
  expect(progress.value).toBe("0")
})

test("seeks directly between moves when reduced motion is enabled", async () => {
  vi.spyOn(window, "matchMedia").mockReturnValue({
    matches: true,
  } as MediaQueryList)
  const { progress } = await setup()
  await act(async () => click(m.next))
  expect(progress.value).toBe("1")
  expect(button(m.play)).toBeTruthy()
  click(m.previous)
  expect(progress.value).toBe("0")
  expect(viewer.animateMove).not.toHaveBeenCalled()
})

test("applies a separate setup, preserves invalid text, and restores the example", async () => {
  const { main, initial, progress } = await setup()
  fireEvent.change(main, { target: { value: "(U R′)2" } })
  fireEvent.change(initial, { target: { value: "Q" } })
  click(m.apply)
  expect((await screen.findByRole("alert")).textContent).toContain("Q")
  expect(document.activeElement).toBe(initial)
  expect(viewer.source.alg).toBe("R U R' U'")
  fireEvent.change(initial, { target: { value: "F2" } })
  click(m.apply)
  await waitFor(() =>
    expect(viewer.source).toEqual({ alg: "U R' U R'", setup: "F2", speed: 1 })
  )
  fireEvent.change(main, { target: { value: "(R U" } })
  click(m.apply)
  expect((await screen.findByRole("alert")).textContent).toBe(m.invalid)
  expect(document.activeElement).toBe(main)
  expect(main.value).toBe("(R U")
  fireEvent.change(main, { target: { value: "(R U)500000" } })
  click(m.apply)
  expect((await screen.findByRole("alert")).textContent).toBe(m.tooLong)
  fireEvent.change(main, { target: { value: "" } })
  click(m.apply)
  await waitFor(() => expect(progress.disabled).toBe(true))
  expect(viewer.source.setup).toBe("F2")
  click(m.example)
  expect(main.value).toBe("R U R' U'")
  expect(initial.value).toBe("")
  expect(progress.disabled).toBe(false)
})

test("uses 3D when available and shows a recoverable message when loading fails", async () => {
  const loseContext = vi.fn()
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce({
    getExtension: () => ({ loseContext }),
  } as unknown as WebGL2RenderingContext)
  await setup()
  expect(viewer.visualization).toBe("3D")
  expect(screen.getByText(m.dragHint)).toBeTruthy()
  expect(loseContext).toHaveBeenCalledOnce()
  cleanup()
  viewer.fail = true
  render(<RubiksCubeAlgorithmAnimator messages={m} />)
  expect((await screen.findByRole("alert")).textContent).toBe(m.loadError)
  expect((button(m.play) as HTMLButtonElement).disabled).toBe(true)
})
