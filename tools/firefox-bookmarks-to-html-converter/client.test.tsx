import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { convert } from "./core/bookmarks"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("passes a valid Firefox example to the conversion worker", async () => {
  const postMessage = vi.fn()
  vi.stubGlobal(
    "Worker",
    class {
      postMessage = postMessage
      terminate() {}
    }
  )
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  const data = await convert(postMessage.mock.calls[0]![0])
  expect(data).toMatchObject({ total: 3, skipped: 0 })
})
