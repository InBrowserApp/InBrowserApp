import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

function button(name: string) {
  return screen.getByRole("button", { name })
}

function model() {
  return screen.getByRole("img", { name: m.viewport })
}

function coordinates(viewport: HTMLElement) {
  return Array.from(viewport.querySelectorAll("circle"), (sphere) => [
    sphere.getAttribute("cx"),
    sphere.getAttribute("cy"),
    sphere.getAttribute("r"),
  ])
}

test("switches crystal structures, shares sites, and shows optional lines", () => {
  const pair = render(<Client messages={m} lang="en" />)
  expect(model().querySelectorAll("[data-site]")).toHaveLength(14)
  expect(model().querySelectorAll("[data-cell-edges] line")).toHaveLength(12)
  expect(model().querySelector("[data-neighbors]")).toBeNull()
  fireEvent.change(screen.getByRole("combobox", { name: m.structure }), {
    target: { value: "salt" },
  })
  expect(model().querySelectorAll('[data-site="sodium"]')).toHaveLength(13)
  expect(model().querySelectorAll('[data-site="chloride"]')).toHaveLength(14)
  expect(screen.getByText("4 Na⁺")).toBeTruthy()
  expect(screen.getByText("4 Cl⁻")).toBeTruthy()
  fireEvent.click(button(m.repeatCells))
  expect(model().querySelectorAll("[data-site]")).toHaveLength(125)
  expect(pair.container.querySelector("dd")?.textContent).toBe("8")
  fireEvent.click(button(m.cellEdges))
  expect(model().querySelector("[data-cell-edges]")).toBeNull()
  fireEvent.click(button(m.neighbors))
  expect(model().querySelectorAll("[data-neighbors] line")).toHaveLength(300)
  fireEvent.click(button(m.singleCell))
  expect(model().querySelectorAll("[data-neighbors] line")).toHaveLength(54)
})

test("rotates by button or pointer and resets the position and zoom", () => {
  render(<Client messages={m} lang="en" />)
  const viewport = model()
  const original = coordinates(viewport)
  const frontSphere = viewport.querySelector("circle:last-of-type")!
  const x = Number(frontSphere.getAttribute("cx"))
  fireEvent.click(button(m.rotateRight))
  expect(coordinates(viewport)).not.toEqual(original)
  expect(Number(frontSphere.getAttribute("cx"))).toBeGreaterThan(x)
  fireEvent.click(button(m.reset))
  expect(coordinates(viewport)).toEqual(original)
  const slider = screen.getByRole("slider", { name: m.zoom })
  fireEvent.keyDown(slider, { key: "End" })
  expect(slider.getAttribute("aria-valuetext")).toBe("125%")
  fireEvent.click(button(m.reset))
  expect(slider.getAttribute("aria-valuetext")).toBe("100%")

  const capture = vi.fn()
  Object.defineProperty(viewport, "setPointerCapture", { value: capture })
  fireEvent.pointerDown(viewport, {
    pointerId: 1,
    button: 2,
    clientX: 100,
    clientY: 100,
  })
  expect(capture).not.toHaveBeenCalled()
  fireEvent.pointerDown(viewport, {
    pointerId: 1,
    button: 0,
    clientX: 100,
    clientY: 100,
  })
  fireEvent.pointerDown(viewport, {
    pointerId: 2,
    button: 0,
    clientX: 120,
    clientY: 100,
  })
  fireEvent.pointerMove(viewport, { pointerId: 2, clientX: 150, clientY: 100 })
  expect(capture).toHaveBeenCalledTimes(1)
  expect(capture).toHaveBeenCalledWith(1)
  expect(coordinates(viewport)).toEqual(original)
  fireEvent.pointerMove(viewport, { pointerId: 1, clientX: 128, clientY: 113 })
  expect(coordinates(viewport)).not.toEqual(original)
  expect(Number(frontSphere.getAttribute("cx"))).toBeGreaterThan(x)
  fireEvent.lostPointerCapture(viewport, { pointerId: 1 })
  const afterDrag = coordinates(viewport)
  fireEvent.pointerMove(viewport, { pointerId: 1, clientX: 150, clientY: 100 })
  expect(coordinates(viewport)).toEqual(afterDrag)
})
