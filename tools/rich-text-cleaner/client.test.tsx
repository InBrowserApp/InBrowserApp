// @vitest-environment jsdom
import { Blob as NodeBlob } from "node:buffer"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import RichTextCleaner from "./client"
import messages from "./messages/en.json"

beforeEach(() => {
  Object.defineProperty(HTMLElement.prototype, "innerText", {
    configurable: true,
    get() {
      return this.textContent
    },
  })
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  window.getSelection()?.removeAllRanges()
  Reflect.deleteProperty(HTMLElement.prototype, "innerText")
})

function setup() {
  render(<RichTextCleaner messages={messages} />)
  return screen.getByRole("textbox", { name: messages.editor })
}

function paste(editor: HTMLElement, html: string, text = "") {
  fireEvent.paste(editor, {
    clipboardData: {
      getData: (type: string) => (type === "text/html" ? html : text),
    },
  })
}

describe("Rich Text Paste Cleaner", () => {
  it("cleans paste markup, respects selection, and clears the editor", () => {
    const editor = setup()
    paste(
      editor,
      '<p class="source">First <span style="font-weight: 700">task</span></p>'
    )
    expect(editor.innerHTML).toBe("<p>First <strong>task</strong></p>")

    const range = document.createRange()
    range.selectNodeContents(editor)
    window.getSelection()?.removeAllRanges()
    window.getSelection()?.addRange(range)
    paste(editor, "", "<new>\nSecond")
    expect(editor.innerHTML).toBe("&lt;new&gt;<br>Second")
    expect(fireEvent.drop(editor)).toBe(false)

    fireEvent.click(screen.getByRole("button", { name: messages.clear }))
    expect(editor.innerHTML).toBe("")
    expect(document.activeElement).toBe(editor)
  })

  it("preserves existing work if the clipboard contains only media", () => {
    const editor = setup()
    editor.textContent = "Typed text"
    fireEvent.input(editor)
    paste(editor, '<img src="https://example.com/diagram.png">')
    expect(screen.getByRole("status").textContent).toBe(messages.noText)
    expect(editor.textContent).toBe("Typed text")
  })

  it("inserts already-cleaned HTML through the native editor when available", () => {
    const editor = setup()
    editor.focus()
    const insert = vi.fn((_command: string, _showUI: boolean, html: string) => {
      editor.innerHTML = html
      return true
    })
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: insert,
    })
    try {
      paste(editor, '<p style="color: red"><b>Notes</b></p>')
      expect(insert).toHaveBeenCalledWith(
        "insertHTML",
        false,
        "<p><b>Notes</b></p>"
      )
      expect(editor.innerHTML).toBe("<p><b>Notes</b></p>")
    } finally {
      Reflect.deleteProperty(document, "execCommand")
    }
  })

  it("writes formatted and plain representations and reports a blocked copy", async () => {
    const editor = setup()
    class TestClipboardItem {
      constructor(readonly types: Record<string, Blob>) {}
    }
    vi.stubGlobal("ClipboardItem", TestClipboardItem)
    vi.stubGlobal("Blob", NodeBlob)
    const write = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Clipboard denied"))
    vi.stubGlobal("navigator", { clipboard: { write } })

    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(editor.querySelector("strong")?.textContent).toBe(
      messages.exampleFirst
    )
    fireEvent.click(screen.getByRole("button", { name: messages.copyRich }))
    await screen.findByRole("button", { name: messages.copied })
    const item = (write.mock.calls[0]![0] as unknown as TestClipboardItem[])[0]!
    expect(await item.types["text/html"]!.text()).toContain("<strong>")
    expect(await item.types["text/plain"]!.text()).toContain(
      messages.exampleTitle
    )

    fireEvent.click(screen.getByRole("button", { name: messages.copied }))
    expect((await screen.findByRole("status")).textContent).toBe(
      messages.richFailed
    )
    expect(editor.textContent).toContain(messages.exampleTitle)
  })
})
