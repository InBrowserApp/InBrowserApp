import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { test, expect, vi, afterEach } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
test.each(["en", "ar"])(
  "prints a blank sheet, a recipe or all continuation cards and blocks invalid copies",
  (lang) => {
    const ctx = {
      font: "",
      measureText: (s: string) => ({
        width: s.length * (ctx.font.includes("100px") ? 50 : 8),
      }),
    }
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
      ctx as CanvasRenderingContext2D
    )
    const print = vi.fn()
    vi.stubGlobal("print", print)
    render(<Client messages={m} lang={lang} />)
    const cards = () => document.querySelectorAll(".recipe-print svg")
    const click = (name: string) =>
      fireEvent.click(screen.getByRole("button", { name }))
    const change = (el: HTMLElement, value: string) =>
      fireEvent.change(el, { target: { value } })
    expect(cards()).toHaveLength(2)
    click(m.example)
    click(m.zoomIn)
    click(m.zoomOut)
    click(m.clear)
    click(m.undo)
    expect(cards()).toHaveLength(1)
    expect(cards()[0]!.textContent).toContain(m.sampleName)
    const [size, paper] = screen.getAllByRole("combobox")
    change(paper!, "letter")
    change(size!, "small")
    const steps = screen.getByLabelText(m.steps)
    change(steps, "line\n".repeat(24) + "last")
    expect(cards()).toHaveLength(4)
    expect(document.querySelectorAll(".recipe-page")).toHaveLength(2)
    click(m.next)
    screen.getByText("Card 2 of 4")
    click(m.previous)
    click(m.print)
    expect(print).toHaveBeenCalledOnce()
    change(steps, "x".repeat(10001))
    screen.getByText(m.limit)
    expect(cards()).toHaveLength(0)
    change(steps, "a\n".repeat(500))
    screen.getByText(m.overflow)
    change(steps, "")
    change(screen.getByLabelText(m.name), "W".repeat(100))
    screen.getByText(m.long)
    click(m.clear)
    expect(cards()).toHaveLength(3)
    change(size!, "large")
    change(screen.getByLabelText(m.name), " ".repeat(100))
    expect(cards()).toHaveLength(2)
  }
)
