import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import TypingSpeedTest from "./client"
import { characters, score } from "./core/score"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

test("counts matching graphemes and standard five-character words", () => {
  const input = characters("e\u0301 👨‍👩‍👦")
  expect(input).toEqual(["é", " ", "👨‍👩‍👦"])
  expect(
    score(
      characters("a".repeat(100)),
      characters("a".repeat(95) + "bbbbb"),
      30000
    )
  ).toEqual({ accuracy: 0.95, cpm: 190, wpm: 38 })
  expect(score(["a"], ["a", "b"], 1000).accuracy).toBe(0.5)
})
function setup() {
  vi.useFakeTimers()
  render(
    <TypingSpeedTest
      lang="en"
      messages={{ ...m, passages: ["hello", "你好"] }}
    />
  )
  return screen.getByRole("textbox") as HTMLTextAreaElement
}
function tick(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms)
  })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("times from the first edit through corrections and freezes on completion", () => {
  const input = setup()
  tick(5000)
  expect(screen.getByText("0.0 s")).toBeTruthy()
  const edit = (value: string) => fireEvent.change(input, { target: { value } })
  edit("hx")
  expect(screen.getByText("50%")).toBeTruthy()
  tick(1000)
  expect(screen.getByText("1.0 s")).toBeTruthy()
  edit("")
  tick(500)
  edit("hello")
  tick(3000)
  expect(screen.getByText("1.5 s")).toBeTruthy()
  expect(screen.getByText("100%")).toBeTruthy()
  expect(screen.getByText("200")).toBeTruthy()
  expect(screen.getByText("40")).toBeTruthy()
  expect(input.readOnly).toBe(true)
  click(m.retry)
  expect(input.value).toBe("")
  expect(document.activeElement).toBe(input)
  expect(input.readOnly).toBe(false)
})
test("ignores paste, drop and uncommitted IME candidates", () => {
  const input = setup()
  expect(fireEvent.paste(input)).toBe(false)
  expect(fireEvent.drop(input)).toBe(false)
  expect(screen.getByRole("alert").textContent).toBe(m.blocked)
  click(m.next)
  fireEvent.compositionStart(input)
  fireEvent.change(input, { target: { value: "nihao" } })
  tick(2000)
  expect(screen.getByText("0 / 2")).toBeTruthy()
  expect(input.readOnly).toBe(false)
  fireEvent.compositionEnd(input, { target: { value: "你好。" } })
  expect(input.value).toBe("你好")
  expect(screen.getByText("2 / 2")).toBeTruthy()
  expect(screen.getByText("100%")).toBeTruthy()
  expect(screen.getByText("60")).toBeTruthy()
  expect(input.readOnly).toBe(true)
  click(m.next)
  expect(screen.getByText("0 / 5")).toBeTruthy()
})
test("does not report speeds for an instantaneous first edit", () => {
  const input = setup()
  fireEvent.change(input, { target: { value: "hello" } })
  expect(screen.getByText(m.finished)).toBeTruthy()
  expect(screen.getAllByText("—")).toHaveLength(2)
})
