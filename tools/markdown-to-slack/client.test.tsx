import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import MarkdownToSlack from "./client"
import { convert } from "./core/convert"
import m from "./messages/en.json"

class TestWorker {
  static current: TestWorker | undefined
  request!: string
  onmessage!: (event: MessageEvent<string>) => void
  onerror!: () => void
  terminate = vi.fn()

  postMessage(request: string) {
    TestWorker.current = this
    this.request = request
  }

  finish() {
    act(() =>
      this.onmessage(
        new MessageEvent("message", { data: convert(this.request) })
      )
    )
  }
}

beforeEach(() => vi.stubGlobal("Worker", TestWorker))
afterEach(() => {
  cleanup()
  TestWorker.current = undefined
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const field = (name: string) =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name })
const edit = (value: string) =>
  fireEvent.change(field(m.input), { target: { value } })

async function nextWorker() {
  await waitFor(() => expect(TestWorker.current).toBeDefined())
  const worker = TestWorker.current!
  TestWorker.current = undefined
  return worker
}

test("switches between the message and a single section without reparsing", async () => {
  const copy = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  render(<MarkdownToSlack lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  expect(field(m.input).selectionStart).toBe(0)
  expect(field(m.input).selectionEnd).toBe(m.sample.length)
  ;(await nextWorker()).finish()
  const text =
    "*Trip plan*\n\nMeet *Friday* at the <https://example.org/map|museum>.\n\n☑ Book tickets\n☐ Pack lunch"
  expect(field(m.output).value).toBe(text)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(JSON.parse(field(m.output).value)).toEqual({
    type: "section",
    text: { type: "mrkdwn", text, verbatim: true },
  })
  fireEvent.click(button(m.copy))
  await waitFor(() => expect(copy).toHaveBeenCalledWith(field(m.output).value))
  fireEvent.click(button(m.clear))
  expect(field(m.output).value).toBe("")
})
test("counts Unicode characters before serialization, retaining raw output", async () => {
  render(<MarkdownToSlack lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("checkbox"))
  const full = "🍋".repeat(3000)
  edit(full)
  ;(await nextWorker()).finish()
  expect(JSON.parse(field(m.output).value).text.text).toBe(full)
  edit(full + "x")
  ;(await nextWorker()).finish()
  expect(screen.getByText(m.over)).toBeDefined()
  expect(button(m.copy).disabled).toBe(true)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(field(m.output).value).toBe(full + "x")
})
test("cancels obsolete requests and recovers after errors", async () => {
  render(<MarkdownToSlack lang="en" messages={m} />)
  edit("first")
  const stale = await nextWorker()
  edit("second")
  const current = await nextWorker()
  expect(stale.terminate).toHaveBeenCalled()
  stale.finish()
  act(() => current.onerror())
  expect(screen.getByText(m.error)).toBeDefined()
  edit("x".repeat(50001))
  expect(screen.getByText(m.large)).toBeDefined()
  edit("[ref]: https://example.org")
  ;(await nextWorker()).finish()
  expect(screen.getByText(m.none)).toBeDefined()
})
