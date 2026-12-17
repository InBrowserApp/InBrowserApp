import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { test, expect, vi, afterEach } from "vitest"
import MazeGenerator from "./client"
import { generate } from "./core/maze"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("marks a continuous, non-repeating path through open walls", () => {
  for (const size of ["small", "medium", "large"] as const) {
    const { width, height, walls, points } = generate(size)
    const route = points.split(" ")
    expect(route[0]).toBe("0.5,0")
    expect(route.at(-1)).toBe(`${width - 0.5},${height}`)
    const cells = route.slice(1, -1)
    expect(new Set(cells).size).toBe(cells.length)
    expect(cells[0]).toBe("0.5,0.5")
    expect(cells.at(-1)).toBe(`${width - 0.5},${height - 0.5}`)
    const segments = new Set(walls.split("M").slice(1))
    for (let i = 1; i < cells.length; i++) {
      const [x, y] = cells[i - 1]!.split(",").map(Number) as [number, number]
      const [a, b] = cells[i]!.split(",").map(Number) as [number, number]
      expect(Math.abs(x - a) + Math.abs(y - b)).toBe(1)
      expect(
        segments.has(
          `${Math.min(x, a) + 0.5} ${Math.min(y, b) + 0.5}${x === a ? "h" : "v"}-1`
        )
      ).toBe(false)
    }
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
