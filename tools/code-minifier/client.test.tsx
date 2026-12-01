import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import CodeMinifier from "./client"
import messages from "./messages/en.json"
import type { Reply, Request } from "./workers/minifier.worker"

const jobs: WorkerStub[] = []

class WorkerStub {
  onmessage?: (event: MessageEvent<Reply>) => void
  terminated = false
  request?: Request

  constructor() {
    jobs.push(this)
  }

  postMessage(request: Request) {
    this.request = request
  }

  terminate() {
    this.terminated = true
  }

  reply(data: Reply) {
    this.onmessage?.(new MessageEvent("message", { data }))
  }
}

beforeEach(() => {
  jobs.length = 0
  vi.stubGlobal("Worker", WorkerStub)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("Code minifier interaction", () => {
  it("invalidates a pending result when the format changes", () => {
    render(<CodeMinifier lang="en" messages={messages} />)
    fireEvent.click(screen.getByRole("button", { name: messages.useSample }))
    fireEvent.click(screen.getByRole("button", { name: messages.minify }))
    const job = jobs[0]!
    expect(job.request?.format).toBe("html")
    fireEvent.click(screen.getByRole("button", { name: "CSS" }))
    expect(job.terminated).toBe(true)
    act(() => job.reply({ output: "<p>stale</p>" }))
    expect(screen.queryByRole("textbox", { name: messages.output })).toBeNull()
    expect(screen.getByRole("textbox", { name: messages.source })).toBeDefined()
  })

  it("preserves the source on failure and displays UTF-8 byte counts after retry", () => {
    render(<CodeMinifier lang="en" messages={messages} />)
    const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.source,
    })
    fireEvent.change(input, { target: { value: "p { color red }" } })
    fireEvent.click(screen.getByRole("button", { name: "CSS" }))
    fireEvent.click(screen.getByRole("button", { name: messages.minify }))
    act(() => jobs[0]!.reply({ error: "Expected ':'" }))
    expect(screen.getByRole("alert").textContent).toContain("Expected ':'")
    expect(input.value).toBe("p { color red }")

    fireEvent.change(input, { target: { value: 'p { content: "é"; }' } })
    fireEvent.click(screen.getByRole("button", { name: messages.minify }))
    act(() => jobs[1]!.reply({ output: 'p{content:"é"}' }))
    expect(
      screen.getByRole<HTMLTextAreaElement>("textbox", {
        name: messages.output,
      }).value
    ).toBe('p{content:"é"}')
    screen.getByText("15 bytes")
  })
})
