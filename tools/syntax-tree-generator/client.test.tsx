import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import SyntaxTreeGenerator from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

describe("Syntax Tree Generator", () => {
  it("guides correction of an incomplete tree and makes the corrected diagram downloadable", async () => {
    render(<SyntaxTreeGenerator messages={messages} language="en" />)
    const input = screen.getByRole("textbox", { name: messages.notation })
    const download = screen.getByRole<HTMLButtonElement>("button", {
      name: messages.download,
    })
    expect(
      screen.getByRole("img", { name: messages.preview }).textContent
    ).toContain("slept")

    fireEvent.change(input, { target: { value: "[S\n  [NP cats" } })
    expect(screen.getByRole("status").textContent).toContain("Line 2, column 3")
    expect(download.disabled).toBe(true)

    fireEvent.change(input, { target: { value: "[S\n  [NP cats & dogs]]" } })
    expect(screen.queryByRole("status")).toBeNull()
    expect(download.disabled).toBe(false)
    fireEvent.click(download)
    const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
    expect(filename).toBe("syntax-tree.svg")
    expect(blob.type).toBe("image/svg+xml;charset=utf-8")
    expect(await blob.text()).toContain("cats &amp; dogs")
  })

  it("preserves the base direction of each mixed-script label in the SVG", async () => {
    render(<SyntaxTreeGenerator messages={messages} language="ar" />)
    fireEvent.change(screen.getByRole("textbox", { name: messages.notation }), {
      target: { value: "[S [NP The cat] [VP نام اليوم!]]" },
    })
    fireEvent.click(screen.getByRole("button", { name: messages.download }))
    const [blob] = vi.mocked(downloadBlob).mock.calls[0]!
    const svg = new DOMParser().parseFromString(
      await blob.text(),
      "image/svg+xml"
    )
    const labels = Array.from(svg.querySelectorAll("text"))
    for (const label of ["The cat", "نام اليوم!"]) {
      expect(
        labels
          .find((text) => text.textContent === label)
          ?.getAttribute("style") ?? ""
      ).toContain("unicode-bidi: plaintext")
    }
  })

  it("allows enough preview width for a wide single-code-point label", () => {
    const context = {
      measureText: () => ({
        width: 122,
        actualBoundingBoxLeft: 60,
        actualBoundingBoxRight: 64,
      }),
    } as unknown as CanvasRenderingContext2D
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context)
    render(<SyntaxTreeGenerator messages={messages} language="en" />)
    fireEvent.change(screen.getByRole("textbox", { name: messages.notation }), {
      target: { value: "[S ﷽]" },
    })
    const svg = screen.getByRole("img", { name: messages.preview })
    expect(Number(svg.getAttribute("width"))).toBeGreaterThan(128)
  })

  it("replaces forbidden XML characters while preserving Unicode and markup in labels", async () => {
    render(<SyntaxTreeGenerator messages={messages} language="en" />)
    fireEvent.change(screen.getByRole("textbox", { name: messages.notation }), {
      target: { value: "[S cats\u0001 & 🐈 <dogs> \ufffe]" },
    })
    fireEvent.click(screen.getByRole("button", { name: messages.download }))
    const [blob] = vi.mocked(downloadBlob).mock.calls[0]!
    const svg = new DOMParser().parseFromString(
      await blob.text(),
      "image/svg+xml"
    )
    expect(svg.querySelector("text:last-child")?.textContent).toBe(
      "cats� & 🐈 <dogs> �"
    )
  })

  it("can clear the example and restore it without leaving the editor", () => {
    render(<SyntaxTreeGenerator messages={messages} language="en" />)
    const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.notation,
    })
    fireEvent.click(screen.getByRole("button", { name: messages.clear }))
    expect(input.value).toBe("")
    expect(document.activeElement).toBe(input)
    expect(screen.getByRole("status").textContent).toBe(messages.empty)

    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(input.value).toContain("[V slept]")
    expect(document.activeElement).toBe(input)
    expect(screen.getByRole("img", { name: messages.preview })).toBeTruthy()
  })
})
