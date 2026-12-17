import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { StrictMode } from "react"
import FlipACoin from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function setup() {
  const random = vi.fn((bytes: Uint8Array) => bytes.fill(0))
  vi.stubGlobal("crypto", { getRandomValues: random })
  render(
    <StrictMode>
      <FlipACoin messages={m} lang="en" />
    </StrictMode>
  )
  return random
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const flip = (index: number) =>
  fireEvent.click(screen.getAllByRole("button", { name: m.flip })[index]!)
const history = () =>
  screen.getAllByRole("listitem").map((item) => item.textContent)

test("both controls toss once and repeated results count independently", () => {
  const random = setup()
  expect(screen.getByRole("status").textContent).toBe(m.ready)
  flip(0)
  flip(1)
  expect(history()).toEqual([m.heads, m.heads])
  expect(random).toHaveBeenCalledTimes(2)
  expect(screen.getByText("2 · 100%")).toBeTruthy()
  random.mockImplementationOnce((bytes) => bytes.fill(128))
  flip(1)
  expect(history()[0]).toBe(m.tails)
  expect(screen.getByText("2 · 66.7%")).toBeTruthy()
  click(m.reset)
  expect(screen.queryByRole("list")).toBeNull()
  expect(screen.getByText(m.empty)).toBeTruthy()
})

test("uses a fresh byte per flip and keeps only the newest ten outcomes", () => {
  const random = setup()
  random.mockImplementationOnce((bytes) => {
    bytes.set([127, 128, 0, 255, 1, 2, 3, 4, 5, 6])
    return bytes
  })
  click(m.ten)
  expect(history()).toEqual([
    m.heads,
    m.heads,
    m.heads,
    m.heads,
    m.heads,
    m.heads,
    m.tails,
    m.heads,
    m.tails,
    m.heads,
  ])
  random.mockImplementationOnce((bytes) => bytes.fill(255))
  click(m.hundred)
  expect(random.mock.calls.map(([a]) => a.length)).toEqual([10, 100])
  expect(history()).toEqual(Array(10).fill(m.tails))
  expect(screen.getByText("102 · 92.7%")).toBeTruthy()
  expect(screen.getByRole("status").textContent).toContain(m.tails)
})

test("does not replace previous results when Web Crypto fails", () => {
  const random = setup()
  flip(0)
  random.mockImplementationOnce(() => {
    throw new Error()
  })
  click(m.hundred)
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  expect(history()).toEqual([m.heads])
  click(m.ten)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByText("11 · 100%")).toBeTruthy()
})
