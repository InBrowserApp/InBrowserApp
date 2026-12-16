import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Converter from "./client"
import { convert, type Request } from "./core/convert"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("opens HTML files and updates the plain text with link targets", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<string>) => void
      postMessage(data: Request) {
        this.onmessage(new MessageEvent("message", { data: convert(data) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Converter messages={m} />)
  const input = container.querySelector("input[type=file]")!
  expect(input.getAttribute("accept")).toContain(".html")
  fireEvent.change(input, {
    target: { files: [new File(['<a href="/map">地図</a>'], "page.html")] },
  })
  await screen.findByDisplayValue("地図")
  fireEvent.click(screen.getByRole("checkbox"))
  await screen.findByDisplayValue("地図 (/map)")
})
