import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import BinaryFileComparison from "./client"
import * as comparison from "./core/compare"
import messages from "./messages/en.json"

const first = new File(["a"], "first.bin")
const second = new File(["b"], "second.bin")

function setup() {
  const { container } = render(
    <BinaryFileComparison lang="en" messages={messages} />
  )
  const inputs =
    container.querySelectorAll<HTMLInputElement>("input[type=file]")
  const button = screen.getByRole("button", { name: messages.compare })
  return {
    button,
    select: (side: number, file: File) =>
      fireEvent.change(inputs[side]!, { target: { files: [file] } }),
  }
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe("Binary File Comparison", () => {
  it("shows byte values and the first offset, then clears stale differences after replacement", async () => {
    const compare = vi
      .spyOn(comparison, "compareFiles")
      .mockResolvedValueOnce({
        count: 73,
        differences: [
          { offset: 16, first: 127, second: 128 },
          { offset: 27, first: null, second: 33 },
        ],
      })
      .mockResolvedValueOnce({ count: 0, differences: [] })
    const { select, button } = setup()
    expect(button).toHaveProperty("disabled", true)
    select(0, first)
    expect(button).toHaveProperty("disabled", true)
    select(1, second)
    fireEvent.click(button)

    const table = await screen.findByRole("table")
    expect(within(table).getByText("0x00000010")).toBeTruthy()
    expect(within(table).getByText("7F")).toBeTruthy()
    expect(within(table).getByText("80")).toBeTruthy()
    expect(within(table).getByText(messages.pastEnd)).toBeTruthy()
    expect(
      screen.getByRole("region", { name: "First 2 differences" })
    ).toBeTruthy()
    expect(screen.getByRole("status").textContent).toBe(messages.different)
    expect(compare.mock.calls[0]?.slice(0, 2)).toEqual([first, second])

    select(1, first)
    expect(screen.queryByRole("table")).toBeNull()
    fireEvent.click(button)
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(messages.identical)
    )
  })

  it("cancels long comparisons and preserves both files for another attempt", async () => {
    let signal: AbortSignal | undefined
    vi.spyOn(comparison, "compareFiles")
      .mockImplementationOnce((_first, _second, request, progress) => {
        signal = request
        progress(35)
        return new Promise((resolve) => {
          request.addEventListener(
            "abort",
            () =>
              queueMicrotask(() => {
                progress(99)
                resolve({ count: 0, differences: [] })
              }),
            { once: true }
          )
        })
      })
      .mockRejectedValueOnce(new Error("read failed"))
      .mockResolvedValueOnce({
        count: 1,
        differences: [{ offset: 0, first: 10, second: 12 }],
      })
    const { select, button } = setup()
    select(0, first)
    select(1, second)
    fireEvent.click(button)
    expect(screen.getByRole("progressbar").getAttribute("value")).toBe("35")
    await act(async () =>
      fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
    )
    expect(signal?.aborted).toBe(true)
    expect(screen.queryByRole("progressbar")).toBeNull()
    expect(document.activeElement).toBe(button)

    fireEvent.click(button)
    expect((await screen.findByRole("alert")).textContent).toBe(messages.error)
    fireEvent.click(button)
    expect(
      await screen.findByRole("region", { name: messages.differences })
    ).toBeTruthy()
  })
})
