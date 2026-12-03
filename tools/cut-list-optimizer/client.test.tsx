import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import CutListOptimizer from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function openTool() {
  return render(
    <CutListOptimizer
      messages={messages}
      lang="en"
      title="Cut List Optimizer"
    />
  )
}

function action(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

describe("Cut List Optimizer", () => {
  it("starts with an editable two-sheet example and can print the whole plan", () => {
    openTool()
    const print = vi.fn()
    vi.stubGlobal("print", print)
    expect(screen.getByText("9/9")).toBeDefined()
    const first = screen.getByRole("img", {
      name: "Cutting diagram for sheet 1",
    })
    const second = screen.getByRole("img", {
      name: "Cutting diagram for sheet 2",
    })
    expect(first.closest("section")?.getAttribute("data-active")).toBe("true")
    expect(first.textContent).toContain("564 × 560")
    expect(first.textContent).toContain("560 × 564")
    action("Next sheet")
    expect(second.closest("section")?.getAttribute("data-active")).toBe("true")
    action("Previous sheet")
    expect(first.closest("section")?.getAttribute("data-active")).toBe("true")
    action("Print / Save PDF")
    expect(print).toHaveBeenCalledOnce()

    fireEvent.change(screen.getByLabelText("Units"), {
      target: { value: "in" },
    })
    expect(screen.getByLabelText<HTMLInputElement>("Length (in)").value).toBe(
      "96.062992"
    )
    expect(
      screen.queryByRole("button", { name: "Print / Save PDF" })
    ).toBeNull()
    action("Generate cut plan")
    expect(screen.getByText("9/9")).toBeDefined()
  })

  it("retains work when a row is incomplete and reports a part that cannot fit", () => {
    openTool()
    action("Add part")
    const row = within(screen.getByRole("group", { name: "P05" }))
    const name = row.getByLabelText("Part name")
    expect(document.activeElement).toBe(name)
    fireEvent.change(name, { target: { value: "Back panel" } })
    action("Generate cut plan")
    expect(screen.getByRole("alert").textContent).toContain("for P05")

    fireEvent.change(row.getByLabelText("Length"), {
      target: { value: "3000" },
    })
    fireEvent.change(row.getByLabelText("Width"), { target: { value: "600" } })
    action("Generate cut plan")
    expect(screen.getByText("Parts that do not fit")).toBeDefined()
    expect(screen.getByText("Back panel")).toBeDefined()
    expect(screen.getByText("9/10")).toBeDefined()
    action("Remove P05")
    action("Generate cut plan")
    expect(screen.queryByText("Parts that do not fit")).toBeNull()
  })

  it("clears sample parts with undo and loads the original example on demand", () => {
    openTool()
    action("Clear parts")
    expect(screen.queryByRole("group", { name: "P01" })).toBeNull()
    action("Generate cut plan")
    expect(screen.getByRole("alert").textContent).toBe(
      "Add a part to generate a cut plan."
    )
    action("Undo clear")
    expect(screen.getByRole("group", { name: "P01" })).toBeDefined()
    action("Clear parts")
    action("Add part")
    expect(screen.getByRole("group", { name: "P01" })).toBeDefined()
    expect(screen.queryByRole("button", { name: "Undo clear" })).toBeNull()
    action("Load example")
    expect(screen.getByText("9/9")).toBeDefined()
  })
})
