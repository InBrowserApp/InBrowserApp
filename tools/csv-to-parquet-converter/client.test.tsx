import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Response } from "./types"

class WorkerStub {
  static instances: WorkerStub[] = []
  onmessage: ((event: MessageEvent<Response>) => void) | null = null
  onerror = null
  terminate = vi.fn()
  postMessage = vi.fn()

  constructor() {
    WorkerStub.instances.push(this)
  }

  reply(data: Response) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  WorkerStub.instances = []
})

test("discards stale results after a parsing setting changes and exports the selected type", () => {
  vi.stubGlobal("Worker", WorkerStub)
  render(<Client messages={m} lang="en" />)

  fireEvent.click(screen.getByRole("button", { name: m.sample }))
  const first = WorkerStub.instances[0]!
  fireEvent.change(screen.getByLabelText(m.delimiter), {
    target: { value: ";" },
  })
  const current = WorkerStub.instances[1]!
  expect(first.terminate).toHaveBeenCalledOnce()
  expect(current.postMessage).toHaveBeenCalledWith(
    expect.objectContaining({
      type: "read",
      options: { delimiter: ";", header: true },
    })
  )
  first.reply({ type: "error", error: "readError" })
  expect(screen.queryByRole("alert")).toBeNull()

  current.reply({
    type: "preview",
    preview: {
      rows: 1,
      columns: [
        {
          name: "id",
          examples: ["001"],
          suggested: "text",
          choices: ["text", "integer"],
        },
      ],
    },
  })
  const kind = screen.getByRole<HTMLSelectElement>("combobox", {
    name: /Parquet type for.*id/,
  })
  expect(kind.value).toBe("text")
  fireEvent.change(kind, { target: { value: "integer" } })
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  expect(current.postMessage).toHaveBeenLastCalledWith({
    type: "write",
    kinds: ["integer"],
  })

  current.reply({ type: "error", error: "writeError" })
  expect(screen.getByRole("alert").textContent).toBe(m.writeError)
  expect(kind.value).toBe("integer")
})
