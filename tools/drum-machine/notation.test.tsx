import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import abcjs from "abcjs"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { exportAbc } from "@workspace/score-export/abc"
import { DrumNotation } from "./notation"
import { emptyPattern, examplePattern, toggleStep } from "./core/pattern"
import messages from "./messages/en.json"

vi.mock("abcjs", () => ({ default: { renderAbc: vi.fn() } }))
vi.mock("@workspace/score-export/abc", () => ({ exportAbc: vi.fn() }))
vi.mock("@workspace/ui/components/tool/score-download-menu", () => ({
  ScoreDownloadMenu: ({
    messages,
    onScore,
  }: {
    messages: { download: string }
    onScore: (format: "pdf") => Promise<unknown>
  }) => (
    <button type="button" onClick={() => void onScore("pdf")}>
      {messages.download}
    </button>
  ),
}))

const observe = vi.fn()
const disconnect = vi.fn()
let resize: ResizeObserverCallback

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: ResizeObserverCallback) {
        resize = callback
      }
      observe = observe
      disconnect = disconnect
    }
  )
})
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})

describe("live drum notation", () => {
  it("draws the same bar after editing and uses current tempo and legend for export", async () => {
    const props = {
      pattern: examplePattern(),
      tempo: 110,
      canDownload: true,
      language: "en",
      messages,
    }
    const view = render(<DrumNotation {...props} />)
    expect(abcjs.renderAbc).toHaveBeenCalledWith(
      expect.anything(),
      expect.stringContaining("[Fg]2g2"),
      expect.anything()
    )
    act(() =>
      resize(
        [{ contentRect: { width: 250 } }] as unknown as ResizeObserverEntry[],
        {} as ResizeObserver
      )
    )
    expect(abcjs.renderAbc).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.anything(),
      expect.objectContaining({ staffwidth: 230 })
    )
    view.rerender(
      <DrumNotation
        {...props}
        pattern={toggleStep(props.pattern, "clap", 2)}
        tempo={130}
      />
    )
    expect(abcjs.renderAbc).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.stringContaining("[dg]2"),
      expect.anything()
    )
    fireEvent.click(
      screen.getByRole("button", { name: messages.downloadScore })
    )
    await waitFor(() =>
      expect(exportAbc).toHaveBeenCalledWith(
        expect.stringContaining("Q:1/4=130"),
        "pdf",
        "drum-score",
        "en"
      )
    )
    expect(vi.mocked(exportAbc).mock.calls[0]![0]).toContain(
      messages.scoreLegend
    )
    view.unmount()
    expect(disconnect).toHaveBeenCalledOnce()
  })

  it("recovers from an engraving error and hides export for the empty pattern", () => {
    vi.mocked(abcjs.renderAbc).mockImplementationOnce(() => {
      throw new Error("Engraver failed")
    })
    const props = {
      pattern: emptyPattern(),
      tempo: 110,
      canDownload: false,
      language: "en",
      messages,
    }
    const view = render(<DrumNotation {...props} />)
    expect(screen.getByRole("alert").textContent).toBe(messages.notationError)
    expect(
      screen.queryByRole("button", { name: messages.downloadScore })
    ).toBeNull()
    view.rerender(
      <DrumNotation {...props} pattern={examplePattern()} canDownload />
    )
    expect(screen.queryByRole("alert")).toBeNull()
    screen.getByRole("button", { name: messages.downloadScore })
  })
})
