import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { test, expect, vi, afterEach } from "vitest"
import MazeGenerator from "./client"
import { generate } from "./core/maze"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("the printed walls form a tree and its only solution matches the key", () => {
  for (const size of ["small", "medium", "large"] as const) {
    const { width, height, walls, points } = generate(size)
    const segments = new Set(walls.split("M"))
    const count = width * height
    const neighbors = Array.from({ length: count }, (): number[] => [])
    let passages = 0
    function connect(a: number, b: number) {
      neighbors[a]!.push(b)
      neighbors[b]!.push(a)
      passages++
    }
    for (let cell = 0; cell < count; cell++) {
      const x = (cell % width) + 1
      const y = Math.floor(cell / width) + 1
      if (x < width && !segments.has(`${x} ${y}v-1`)) connect(cell, cell + 1)
      if (y < height && !segments.has(`${x} ${y}h-1`))
        connect(cell, cell + width)
    }
    expect(passages).toBe(count - 1)
    const queue = [0]
    const paths = new Map([[0, "0.5,0 0.5,0.5"]])
    for (const cell of queue) {
      for (const next of neighbors[cell]!) {
        if (paths.has(next)) continue
        paths.set(
          next,
          `${paths.get(cell)} ${(next % width) + 0.5},${Math.floor(next / width) + 0.5}`
        )
        queue.push(next)
      }
    }
    expect(paths.size).toBe(count)
    expect(points).toBe(`${paths.get(count - 1)} ${width - 0.5},${height}`)
  }
})

test("keeps the key separate from the worksheet regardless of preview", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<MazeGenerator messages={m} />)
  const svg = container.querySelector(".maze-drawing")!
  const walls = svg.querySelector("path")!.getAttribute("d")
  const pages = document.querySelector(".maze-print")!
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.solution)
  expect(svg.querySelector("polyline")).toBeTruthy()
  expect(
    pages.children[1]!.querySelector("polyline")!.getAttribute("points")
  ).toBe(svg.querySelector("polyline")!.getAttribute("points"))
  expect(pages.querySelector("section")!.querySelector("polyline")).toBeNull()
  for (const path of pages.querySelectorAll("svg > path"))
    expect(path.getAttribute("d")).toBe(walls)
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  expect(pages.getAttribute("data-size")).toBe("Letter")
  fireEvent.click(screen.getByLabelText(m.include))
  expect(pages.children).toHaveLength(1)
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  click(m.newMaze)
  expect(container.querySelector("polyline")).toBeNull()
  expect(screen.getByRole("status").textContent).toContain("2")
  fireEvent.change(screen.getByLabelText(m.size), {
    target: { value: "small" },
  })
  expect(svg.getAttribute("viewBox")).toBe("-0.1 -1.25 8.2 12.5")
})
