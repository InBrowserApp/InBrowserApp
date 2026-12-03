import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"
import type { Reply } from "./profile.worker"

class ProfileWorker {
  static current: ProfileWorker
  onmessage?: (event: MessageEvent<Reply>) => void
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor() {
    ProfileWorker.current = this
  }

  reply(data: Reply) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("loads a terrain example, ignores stale samples, and clears it", () => {
  vi.stubGlobal("Worker", ProfileWorker)
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const worker = ProfileWorker.current
  expect(worker.postMessage).toHaveBeenCalledWith({
    type: "open",
    file: "example",
  })
  worker.reply({
    type: "ready",
    file: new File(["terrain"], "sample.tif"),
    preview: {
      details: {
        width: 3,
        height: 3,
        bands: 1,
        color: false,
        crs: "EPSG:4326",
        bounds: [0, 0, 3, 3],
        noData: null,
      },
      width: 3,
      height: 3,
      pixels: new Uint8ClampedArray(36),
      band: 0,
    },
  })
  expect(worker.postMessage).toHaveBeenLastCalledWith({
    type: "sample",
    id: 1,
    line: [
      [0, 2],
      [2, 0],
    ],
  })
  fireEvent.submit(
    screen
      .getByRole("button", { name: messages.apply, hidden: true })
      .closest("form")!
  )
  worker.reply({
    type: "profile",
    id: 1,
    samples: [{ distance: 0, elevation: 2 }],
  })
  expect(screen.queryByRole("button", { name: messages.csv })).toBeNull()
  worker.reply({
    type: "profile",
    id: 2,
    samples: [{ distance: 0, elevation: 2 }],
  })
  expect(screen.getByRole("button", { name: messages.svg })).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  expect(worker.terminate).toHaveBeenCalled()
  expect(screen.getByRole("button", { name: messages.example })).toBeTruthy()
})
