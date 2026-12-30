import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { analyze, type Request, type Result } from "./core/chat"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("updates ambiguous dates and removes stale statistics on replacement and clear", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: Request) {
        this.onmessage(new MessageEvent("message", { data: await analyze(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("Apr 5, 2026 · 5")
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "dayFirst" },
  })
  await screen.findByText("May 4, 2026 · 5")
  const data = Array.from(
    { length: 31 },
    (_, i) => "2026-01-15, 15:00 - Person" + i + ": private"
  )
  fireEvent.change(container.querySelector("input")!, {
    target: { files: [new File([data.join("\n")], "group.txt")] },
  })
  await screen.findByText("Person0")
  expect(screen.queryByText("Person10")).toBeNull()
  expect(container.textContent).not.toContain("private")
  fireEvent.click(
    screen.getByRole("button", { name: m.more + " · " + m.bySender })
  )
  expect(screen.queryByText("Person30")).toBeNull()
  expect(screen.getByText(m.more)).toBeTruthy()
  expect(screen.getByText("Person10")).toBeTruthy()
  fireEvent.click(screen.getByText(m.less))
  expect(screen.queryByText("Person10")).toBeNull()
  fireEvent.change(container.querySelector("input")!, {
    target: {
      files: [new File(["2026-01-15, 15:00 - Alex left"], "notice.txt")],
    },
  })
  await screen.findByText(m.onlyNotices)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByText("Person0")).toBeNull()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.chooseFile })
  )
})
test("offers a retry on worker failure", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("alert").textContent).toBe(m.readError)
})
