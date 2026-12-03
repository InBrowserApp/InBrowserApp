import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import Client from "./client"
import en from "./messages/en.json"
import { saveChart } from "./save-chart"

vi.mock("./save-chart", () => ({ saveChart: vi.fn() }))

let viewportWidth: number

beforeEach(() => {
  viewportWidth = 382
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private callback: ResizeObserverCallback) {}
      observe() {
        this.callback(
          [{ contentRect: { width: viewportWidth } } as ResizeObserverEntry],
          this
        )
      }
      unobserve() {}
      disconnect() {}
    }
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

function isDisabled(name: string) {
  return (screen.getByRole("button", { name }) as HTMLButtonElement).disabled
}

it("opens the example, changes traces and marker, and downloads the chosen chart", async () => {
  render(<Client messages={en} lang="en" />)
  click(en.example)
  const magnitude = screen.getByRole("img", { name: en.magnitudeDb })
  expect(magnitude.getAttribute("width")).toBe("382")
  expect(
    screen.getByRole("button", { name: "S21" }).getAttribute("aria-pressed")
  ).toBe("true")
  click("S11")
  expect(isDisabled("S21")).toBe(true)
  click("S12")

  fireEvent.change(screen.getByRole("slider", { name: en.marker }), {
    target: { value: 0 },
  })
  expect(screen.getByRole("slider").getAttribute("aria-valuetext")).toBe(
    "1 GHz"
  )

  click(en.smith)
  expect(
    screen.getByRole("img", { name: en.smith }).querySelector("clipPath")
  ).toBeTruthy()
  expect(
    screen.getByRole("img", { name: en.smith }).getAttribute("width")
  ).toBe("382")
  expect(screen.queryByRole("button", { name: "S21" })).toBeNull()
  expect(
    screen.getByRole("button", { name: "S22" }).getAttribute("aria-pressed")
  ).toBe("true")
  click("S22")
  expect(isDisabled("S11")).toBe(true)
  click(en.download)
  expect(saveChart).toHaveBeenCalledWith(
    screen.getByRole("img", { name: en.smith }),
    "example-smith.png",
    "Frequency marker · 1 GHz"
  )

  click(en.magnitude)
  expect(
    screen.getByRole("button", { name: "S12" }).getAttribute("aria-pressed")
  ).toBe("true")
  click(en.clear)
  expect(screen.queryByRole("img", { name: en.magnitudeDb })).toBeNull()
})

it("uses the available width for magnitude but keeps Smith charts near square", () => {
  viewportWidth = 1050
  render(<Client messages={en} lang="en" />)
  click(en.example)
  expect(
    screen.getByRole("img", { name: en.magnitudeDb }).getAttribute("width")
  ).toBe("1050")
  click(en.smith)
  const smith = screen.getByRole("img", { name: en.smith })
  expect(smith.getAttribute("width")).toBe("440")
  expect(smith.getAttribute("height")).toBe("440")
})

it("labels close frequencies with distinct offsets from the sweep start", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const source = "# GHz S MA\n2.4 1 0\n2.400000001 0.9 0\n2.400000002 0.8 0"
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [new File([source], "narrow.s1p")] },
  })
  const chart = await screen.findByRole("img", { name: en.magnitudeDb })
  await waitFor(() => expect(chart.getAttribute("width")).toBe("382"))
  const tickY = chart
    .querySelector('text[text-anchor="start"]')
    ?.getAttribute("y")
  const labels = Array.from(
    chart.querySelectorAll(`text[y="${tickY}"]`),
    (label) => label.textContent
  )
  expect(chart.textContent).toContain("Frequency (Hz + 2.4 GHz)")
  expect(labels).toEqual(["0", "1", "2"])
})

it("loads a one-point one-port file and shows exact zeros without invalid plot coordinates", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const input = container.querySelector("input[type=file]")!
  fireEvent.change(input, {
    target: { files: [new File(["# MHz S RI\n1 0 0"], "probe.s1p")] },
  })
  expect(await screen.findByText("probe.s1p")).toBeTruthy()
  expect(screen.getByText(/−∞ dB/)).toBeTruthy()
  expect(screen.queryByRole("slider")).toBeNull()
  const magnitude = screen.getByRole("img", { name: en.magnitudeDb })
  expect(magnitude.innerHTML).not.toContain("Infinity")
  click(en.smith)
  expect(
    screen
      .getByRole("img", { name: en.smith })
      .querySelector("path[d$='h0.01']")
  ).toBeTruthy()
})

it("keeps the last chart during a replacement read and recovers from a failed read", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  click(en.example)
  const replacement = new File([], "bad.s2p")
  let fail!: (reason: Error) => void
  vi.spyOn(replacement, "text").mockReturnValue(
    new Promise((_, reject) => {
      fail = reject
    })
  )
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [replacement] },
  })
  expect(isDisabled(en.download)).toBe(true)
  fail(new Error("read failed"))
  expect(await screen.findByText(en.readError)).toBeTruthy()
  expect(isDisabled(en.download)).toBe(false)
})

it("ignores a pending file after clearing and reports an invalid replacement", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const input = container.querySelector("input[type=file]")!
  const file = new File([], "late.s2p")
  let load!: (text: string) => void
  vi.spyOn(file, "text").mockReturnValue(
    new Promise((resolve) => {
      load = resolve
    })
  )
  fireEvent.change(input, { target: { files: [file] } })
  click(en.clear)
  load("# GHz S MA\n1 1 0 1 0 1 0 1 0")
  fireEvent.change(input, {
    target: { files: [new File(["# Hz S RI\n10 x 0"], "broken.s1p")] },
  })
  expect((await screen.findByRole("alert")).textContent).toContain("Line 2")
  expect(screen.queryByText("late.s2p")).toBeNull()
})

it("reports a failed PNG export and resets its error when switching plots", async () => {
  render(<Client messages={en} lang="en" />)
  click(en.example)
  vi.mocked(saveChart).mockRejectedValueOnce(new Error("canvas failed"))
  click(en.download)
  expect(await screen.findByText(en.downloadError)).toBeTruthy()
  click(en.smith)
  await waitFor(() => expect(screen.queryByText(en.downloadError)).toBeNull())
})
