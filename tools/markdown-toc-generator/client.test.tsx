import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import MarkdownTocGenerator from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function input() {
  return screen.getByLabelText(messages.input) as HTMLTextAreaElement
}

function output() {
  return screen.getByLabelText(messages.output) as HTMLTextAreaElement
}

describe("Markdown TOC Generator", () => {
  it("generates a live outline and applies heading controls", () => {
    render(<MarkdownTocGenerator messages={messages} />)
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(document.activeElement).toBe(input())
    expect(output().value).toContain("  - [Install](#install)")
    fireEvent.change(input(), {
      target: { value: "# Install\n## Install\n### Windows\n## Upgrading" },
    })
    expect(output().value).toBe(
      "- [Install](#install-1)\n  - [Windows](#windows)\n- [Upgrading](#upgrading)"
    )
    fireEvent.change(
      screen.getByRole("combobox", { name: messages.deepestHeading }),
      {
        target: { value: "2" },
      }
    )
    expect(output().value).toBe(
      "- [Install](#install-1)\n- [Upgrading](#upgrading)"
    )
    fireEvent.click(
      screen.getByRole("checkbox", { name: messages.includeTitle })
    )
    expect(output().value).toBe(
      "- [Install](#install)\n  - [Install](#install-1)\n  - [Upgrading](#upgrading)"
    )
    fireEvent.change(input(), { target: { value: "No headings" } })
    expect(output().placeholder).toBe(messages.noHeadings)
  })

  it("reads a local file, preserves text on error and keeps newer edits", async () => {
    const { container } = render(<MarkdownTocGenerator messages={messages} />)
    const picker =
      container.querySelector<HTMLInputElement>('input[type="file"]')!
    const click = vi.spyOn(picker, "click")
    fireEvent.click(screen.getByRole("button", { name: messages.openFile }))
    expect(click).toHaveBeenCalledOnce()
    fireEvent.change(picker, { target: { files: [] } })

    const readme = new File(["## From file"], "README.md")
    fireEvent.change(picker, { target: { files: [readme] } })
    await waitFor(() =>
      expect(output().value).toBe("- [From file](#from-file)")
    )

    const broken = new File([], "broken.md")
    vi.spyOn(broken, "text").mockRejectedValueOnce(
      new Error("Disk read failed")
    )
    fireEvent.change(picker, { target: { files: [broken] } })
    expect(await screen.findByRole("alert")).toHaveProperty(
      "textContent",
      messages.readError
    )
    expect(input().value).toBe("## From file")

    const stale = new File([], "old.md")
    let finishRead!: (text: string) => void
    vi.spyOn(stale, "text").mockReturnValue(
      new Promise((resolve) => {
        finishRead = resolve
      })
    )
    fireEvent.change(picker, { target: { files: [stale] } })
    fireEvent.change(input(), { target: { value: "## New edit" } })
    await act(async () => finishRead("## Old file"))
    expect(screen.queryByRole("alert")).toBeNull()
    expect(output().value).toBe("- [New edit](#new-edit)")
  })
})
