import { cleanup, fireEvent, render, screen, act } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import ReadingSpeedTest from "./client"
import m from "./messages/en.json"
import { counts } from "./core/rsp"
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
test("hides the passage until start and freezes speed before checking answers", () => {
  vi.useFakeTimers()
  const first = m.passages[0]!
  render(<ReadingSpeedTest lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const click = (name: string) => fireEvent.click(button(name))
  expect(screen.queryByText(first.paragraphs[0]!)).toBeNull()
  click(m.start)
  expect(button(m.finish)).toHaveProperty("disabled", true)
  expect(screen.getByText(first.paragraphs[0]!)).toBeTruthy()
  act(() => vi.advanceTimersByTime(60125))
  click(m.finish)
  expect(screen.queryByText(first.paragraphs[0]!)).toBeNull()
  expect(button(m.check)).toHaveProperty("disabled", true)
  act(() => vi.advanceTimersByTime(25000))
  first.questions.forEach((q, i) =>
    fireEvent.click(
      screen.getByRole("radio", {
        name: q.options[(q.correct + (i === 1 ? 1 : 0)) % 3]!,
      })
    )
  )
  click(m.check)
  expect(screen.getByText("2 / 3")).toBeTruthy()
  expect(screen.getByText("60.1 s")).toBeTruthy()
  expect(
    screen.getByText(String(counts(first.paragraphs, "en").words))
  ).toBeTruthy()
  expect(
    screen.getByText(
      m.answer +
        " — " +
        first.questions[1]!.options[first.questions[1]!.correct]
    )
  ).toBeTruthy()
  click(m.retry)
  click(m.start)
  expect(button(m.finish)).toHaveProperty("disabled", true)
  click(m.cancel)
  click(m.next)
  expect(screen.getByText(m.passages[1]!.title)).toBeTruthy()
})
test("explains when segmentation is unavailable", () => {
  vi.stubGlobal(
    "Intl",
    Object.create(Intl, { Segmenter: { value: undefined } })
  )
  render(<ReadingSpeedTest lang="en" messages={m} />)
  expect(screen.getByRole("alert").textContent).toBe(m.unsupported)
})
