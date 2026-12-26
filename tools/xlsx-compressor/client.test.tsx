import { act } from "react"
import { createRoot } from "react-dom/client"
import { it, expect, vi } from "vitest"
import type { Update } from "@workspace/office-compression"
import Client from "./client"
import messages from "./messages/en.json"

it.each([
  ["Catalog.XLSX", "Catalog-compressed.xlsx", 4096, 4095, "1 B"],
  [
    "表".repeat(82) + ".xlsx",
    "表".repeat(76) + "-compressed.xlsx",
    4,
    2,
    "50%",
  ],
])(
  "requests Excel compression and links a smaller copy of %s",
  (inputName, outputName, original, compressed, savings) => {
    const send = vi.fn()
    let reply: (data: Update) => void
    class Worker {
      onmessage?: (event: MessageEvent<Update>) => void
      postMessage = send
      terminate = vi.fn()
      constructor() {
        reply = (data) =>
          this.onmessage?.(new MessageEvent("message", { data }))
      }
    }
    vi.stubGlobal("Worker", Worker)
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
    const container = document.createElement("div")
    const root = createRoot(container)
    try {
      act(() => root.render(<Client lang="en" messages={messages} />))
      const file = new File([new Uint8Array(original)], inputName)
      const input = container.querySelector('input[type="file"]')!
      expect(input.getAttribute("accept")).toBe(".xlsx")
      Object.defineProperty(input, "files", { value: [file] })
      act(() => {
        input.dispatchEvent(new Event("change", { bubbles: true }))
      })
      const button = Array.from(container.querySelectorAll("button")).find(
        (b) => b.textContent === messages.compress
      )!
      act(() => button.click())
      expect(send).toHaveBeenCalledWith({
        file,
        format: "xlsx",
        preset: "balanced",
      })
      act(() =>
        reply({ kind: "ready", output: new Blob([new Uint8Array(compressed)]) })
      )
      expect(container.querySelector("a")?.download).toBe(outputName)
      expect(
        container.querySelector("dd[data-emphasis=true]")?.textContent
      ).toBe(savings)
    } finally {
      act(() => root.unmount())
      vi.unstubAllGlobals()
    }
  }
)
