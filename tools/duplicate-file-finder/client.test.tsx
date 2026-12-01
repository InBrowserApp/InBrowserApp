import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import DuplicateFileFinder from "./client"
import * as duplicates from "./core/duplicates"
import messages from "./messages/en.json"

const inputFile = Object.defineProperty(
  new File(["a"], "original.txt"),
  "webkitRelativePath",
  {
    value: "downloads/original.txt",
  }
)
const empty = { groups: [], unreadable: [], extraCopies: 0, extraBytes: 0 }

function setup() {
  const { container } = render(
    <DuplicateFileFinder lang="en" messages={messages} />
  )
  const input = container.querySelector<HTMLInputElement>(
    "input[webkitdirectory]"
  )!
  return {
    input,
    choose: (files: File[]) => fireEvent.change(input, { target: { files } }),
  }
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe("Duplicate File Finder", () => {
  it("shows groups, relative paths, and skipped files and copies group paths", async () => {
    vi.spyOn(duplicates, "findDuplicates").mockResolvedValue({
      groups: [
        { size: 1, paths: ["downloads/copy.txt", "downloads/original.txt"] },
      ],
      unreadable: ["downloads/missing.txt"],
      extraCopies: 1,
      extraBytes: 1,
    })
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } })
    const { input, choose } = setup()
    const pick = vi.spyOn(input, "click")
    fireEvent.click(screen.getByRole("button", { name: messages.chooseFolder }))
    expect(pick).toHaveBeenCalled()
    choose([inputFile])
    expect(await screen.findByText("downloads/copy.txt")).toBeTruthy()
    expect(screen.getByText("downloads")).toBeTruthy()
    expect(
      screen.getByText(messages.skipped.replace("{count}", "1"))
    ).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: messages.copyPaths }))
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith(
        "downloads/copy.txt\ndownloads/original.txt"
      )
    )
  })

  it("reveals more groups on request", async () => {
    vi.spyOn(duplicates, "findDuplicates").mockResolvedValue({
      ...empty,
      groups: Array.from({ length: 13 }, (_, i) => ({
        size: i + 1,
        paths: [`downloads/${i}.txt`, `downloads/${i}-copy.txt`],
      })),
      extraCopies: 13,
    })
    setup().choose([inputFile])
    const more = await screen.findByRole("button", { name: messages.showMore })
    expect(screen.queryByText("downloads/12-copy.txt")).toBeNull()
    fireEvent.click(more)
    const revealedGroup = screen
      .getByText("downloads/12-copy.txt")
      .closest("li[tabindex]")
    expect(document.activeElement).toBe(revealedGroup)
    expect(screen.queryByRole("button", { name: messages.showMore })).toBeNull()
  })

  it("reports unreadable candidates without announcing a clean scan", async () => {
    vi.spyOn(duplicates, "findDuplicates").mockResolvedValue({
      ...empty,
      unreadable: ["downloads/unavailable.txt"],
    })
    setup().choose([inputFile])
    const skipped = messages.skipped.replace("{count}", "1")
    expect(
      await screen.findByText(skipped, { selector: "summary" })
    ).toBeTruthy()
    expect(screen.getByRole("status").textContent).toContain(skipped)
    expect(screen.queryByText(messages.noDuplicates)).toBeNull()
  })

  it("can cancel a scan, recover from an error, and display an empty report", async () => {
    let signal: AbortSignal | undefined
    const find = vi
      .spyOn(duplicates, "findDuplicates")
      .mockImplementationOnce((_files, nextSignal, progress) => {
        signal = nextSignal
        progress(30)
        return new Promise((_, reject) => {
          nextSignal.addEventListener(
            "abort",
            () => reject(nextSignal.reason),
            { once: true }
          )
        })
      })
      .mockRejectedValueOnce(new Error("could not load hasher"))
      .mockResolvedValueOnce(empty)

    const { choose } = setup()
    choose([inputFile])
    expect(screen.getByRole("progressbar").getAttribute("value")).toBe("30")
    expect(
      screen
        .getByRole("button", { name: messages.scanning })
        .getAttribute("aria-disabled")
    ).toBe("true")
    await act(async () =>
      fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
    )
    expect(signal?.aborted).toBe(true)
    expect(screen.queryByRole("progressbar")).toBeNull()

    choose([inputFile])
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.scanError
    )
    choose([])
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(messages.noDuplicates)
    )
    expect(
      screen.getByRole("button", { name: messages.changeFolder })
    ).toBeTruthy()
    expect(find).toHaveBeenCalledTimes(3)
  })
})
