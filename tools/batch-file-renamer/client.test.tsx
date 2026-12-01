import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import BatchFileRenamer from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const inputFiles = [
  new File(["photo A"], "IMG_002.jpg"),
  new File(["photo B"], "IMG_003.jpg"),
]

function setup() {
  const { container } = render(
    <BatchFileRenamer lang="en" messages={messages} />
  )
  const picker = container.querySelector<HTMLInputElement>("input[type=file]")!
  return {
    picker,
    add: (files: File[]) => fireEvent.change(picker, { target: { files } }),
    fill: (label: string, value: string) => {
      fireEvent.change(screen.getByLabelText(label), { target: { value } })
    },
  }
}

function mode(label: string) {
  fireEvent.keyDown(screen.getByRole("combobox", { name: messages.rule }), {
    key: "Enter",
  })
  fireEvent.click(screen.getByRole("option", { name: label }))
}

afterEach(cleanup)
beforeEach(() => {
  vi.mocked(createZip).mockReset()
  vi.mocked(downloadBlob).mockReset()
})

describe("Batch File Renamer", () => {
  it("adds files, previews live text changes, and downloads matching ZIP entries", async () => {
    const blob = new Blob(["zip"])
    vi.mocked(createZip).mockResolvedValue(blob)
    const { add, fill, picker } = setup()
    const open = vi.spyOn(picker, "click")
    fireEvent.click(screen.getByRole("button", { name: messages.chooseFiles }))
    expect(open).toHaveBeenCalled()
    add([])
    expect(screen.queryByText(messages.preview)).toBeNull()
    add([inputFiles[0]!])
    add([inputFiles[1]!])

    const download = screen.getByRole("button", { name: messages.download })
    expect(download).toHaveProperty("disabled", true)
    fill(messages.findText, "IMG_")
    fill(messages.replaceText, "Trip_")
    expect(screen.getByText("Trip_002.jpg")).toBeTruthy()
    expect(screen.getByText("Trip_003.jpg")).toBeTruthy()
    fireEvent.click(download)

    await waitFor(() =>
      expect(downloadBlob).toHaveBeenCalledWith(blob, "renamed-files.zip")
    )
    expect(vi.mocked(createZip).mock.calls[0]?.[0]).toEqual([
      { path: "Trip_002.jpg", file: inputFiles[0] },
      { path: "Trip_003.jpg", file: inputFiles[1] },
    ])
  })

  it("lets the user resolve name collisions and removes or clears selected files", () => {
    const { add, fill } = setup()
    add([...inputFiles, new File(["other"], "Trip_002.jpg")])
    fill(messages.findText, "IMG_")
    fill(messages.replaceText, "Trip_")
    expect(screen.getAllByText(messages.duplicateName)).toHaveLength(2)
    expect(
      screen.getByRole("button", { name: messages.download })
    ).toHaveProperty("disabled", true)

    const row = screen
      .getByRole("button", { name: "Remove Trip_002.jpg" })
      .closest("li")!
    fireEvent.click(within(row).getByRole("button"))
    expect(screen.queryByText(messages.resolveNames)).toBeNull()
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Remove IMG_003.jpg" })
    )
    expect(
      screen.getByRole("button", { name: messages.download })
    ).toHaveProperty("disabled", false)
    fireEvent.click(screen.getByRole("button", { name: messages.clearFiles }))
    expect(screen.queryByText(messages.preview)).toBeNull()
    expect(screen.getByRole("button", { name: messages.chooseFiles })).toBe(
      document.activeElement
    )
    add([inputFiles[0]!])
    fireEvent.click(screen.getByRole("button", { name: "Remove IMG_002.jpg" }))
    expect(screen.getByRole("button", { name: messages.chooseFiles })).toBe(
      document.activeElement
    )
  })

  it("supports affixes, numbering, and changing file extensions", () => {
    const { add, fill } = setup()
    add(inputFiles)
    mode(messages.affix)
    fill(messages.suffix, "-reviewed")
    expect(screen.getByText("IMG_002-reviewed.jpg")).toBeTruthy()
    fireEvent.click(
      screen.getByRole("checkbox", { name: messages.keepExtensions })
    )
    expect(screen.getByText("IMG_002.jpg-reviewed")).toBeTruthy()
    mode(messages.number)
    fill(messages.numberPrefix, "trip-")
    fill(messages.startNumber, "9")
    expect(screen.getByText("trip-09")).toBeTruthy()
    expect(screen.getByText("trip-10")).toBeTruthy()
    fill(messages.startNumber, "-1")
    expect(screen.getByRole("alert").textContent).toBe(messages.invalidStart)
    expect(
      screen.getByRole("button", { name: messages.download })
    ).toHaveProperty("disabled", true)
  })

  it("cancels packaging and preserves files for error recovery", async () => {
    let signal: AbortSignal | undefined
    vi.mocked(createZip)
      .mockImplementationOnce((_items, _level, request, progress) => {
        signal = request
        progress({ path: "Trip_002.jpg", percent: 26 })
        return new Promise((resolve) => {
          request.addEventListener(
            "abort",
            () =>
              queueMicrotask(() => {
                progress({ path: "Trip_002.jpg", percent: 98 })
                resolve(new Blob(["late result"]))
              }),
            { once: true }
          )
        })
      })
      .mockRejectedValueOnce(new Error("device could not read file"))
    const { add, fill } = setup()
    add(inputFiles)
    fill(messages.findText, "IMG_")
    fill(messages.replaceText, "Trip_")
    fireEvent.click(screen.getByRole("button", { name: messages.download }))
    expect(screen.getByRole("progressbar").getAttribute("value")).toBe("26")
    await act(async () =>
      fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
    )
    expect(signal?.aborted).toBe(true)
    expect(screen.queryByRole("progressbar")).toBeNull()
    expect(downloadBlob).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole("button", { name: messages.download }))
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.downloadError
    )
    expect(screen.getByText("Trip_002.jpg")).toBeTruthy()
  })
})
