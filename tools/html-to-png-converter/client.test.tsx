import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import HtmlToPngConverter from "./client"
import messages from "./messages/en.json"
import { renderPng } from "./render-png"

vi.mock("./render-png", () => ({ renderPng: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe("HTML to PNG interaction", () => {
  it("keeps pasted source when a dimension needs correction", () => {
    render(<HtmlToPngConverter lang="en" messages={messages} />)
    const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.source,
    })
    fireEvent.change(input, { target: { value: "<p>Hello</p>" } })
    fireEvent.change(screen.getByRole("spinbutton", { name: messages.width }), {
      target: { value: "0" },
    })
    fireEvent.click(screen.getByRole("button", { name: messages.convert }))
    expect(screen.getByRole("alert").textContent).toBe(messages.sizeError)
    expect(input.value).toBe("<p>Hello</p>")
    expect(renderPng).not.toHaveBeenCalled()
  })

  it("discards a PNG when the dimensions change during rendering", async () => {
    let resolve!: (blob: Blob) => void
    vi.mocked(renderPng).mockReturnValueOnce(
      new Promise((done) => {
        resolve = done
      })
    )
    render(<HtmlToPngConverter lang="en" messages={messages} />)
    fireEvent.click(screen.getByRole("button", { name: messages.useSample }))
    fireEvent.click(screen.getByRole("button", { name: messages.convert }))
    screen.getByRole("button", { name: messages.working })
    fireEvent.change(
      screen.getByRole("spinbutton", { name: messages.height }),
      { target: { value: "250" } }
    )
    await act(async () => resolve(new Blob(["stale"], { type: "image/png" })))
    expect(screen.queryByRole("img", { name: messages.resultAlt })).toBeNull()
    screen.getByText(messages.empty)
  })
})
