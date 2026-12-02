import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import DependencyTreeEditor from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe("Dependency Tree Editor", () => {
  it("builds a new annotation using token heads and relations", async () => {
    render(<DependencyTreeEditor messages={messages} />)
    const tokens = screen.getByRole("textbox", { name: messages.tokens })
    const exportConllu = screen.getByRole<HTMLButtonElement>("button", {
      name: messages.export,
    })
    fireEvent.change(tokens, { target: { value: "雪 降る" } })
    fireEvent.click(screen.getByRole("button", { name: messages.useTokens }))
    expect(exportConllu.disabled).toBe(true)
    expect(screen.getByRole("status").textContent).toBe(
      messages.errors.incomplete
    )

    fireEvent.change(
      screen.getByRole("combobox", { name: "Head for 2 降る" }),
      { target: { value: "0" } }
    )
    fireEvent.change(screen.getByRole("combobox", { name: "Head for 1 雪" }), {
      target: { value: "2" },
    })
    const relation = screen.getByLabelText("Relation for 1 雪")
    fireEvent.change(relation, { target: { value: "NSUBJ" } })
    expect(exportConllu.disabled).toBe(true)
    expect(screen.getByRole("status").textContent).toBe(
      messages.errors.relation
    )
    fireEvent.change(relation, { target: { value: "nsubj:pass" } })
    expect(exportConllu.disabled).toBe(false)
    fireEvent.click(exportConllu)
    const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
    expect(name).toBe("dependency-tree.conllu")
    expect(await file.text()).toContain(
      "1\t雪\t_\t_\t_\t_\t2\tnsubj:pass\t_\t_\n2\t降る\t_\t_\t_\t_\t0\troot\t_\t_"
    )
    fireEvent.click(screen.getByRole("button", { name: messages.svg }))
    const [svg] = vi.mocked(downloadBlob).mock.calls[1]!
    expect(await svg.text()).toContain("nsubj")
  })

  it("keeps the previous tree after an import error and loads the corrected text", () => {
    const { container } = render(<DependencyTreeEditor messages={messages} />)
    container.querySelector("details")!.open = true
    const input = screen.getByLabelText(messages.conllu)
    const load = screen.getByRole("button", { name: messages.load })
    const diagram = screen.getByRole("img", { name: messages.diagram })

    fireEvent.change(input, { target: { value: "1\tword" } })
    fireEvent.click(load)
    expect(screen.getByText(messages.errors.badFormat)).toBeTruthy()
    expect(diagram.textContent).toContain("reads")

    fireEvent.change(input, {
      target: { value: "# text = Hi\n1\tHi\thi\tINTJ\t_\t_\t0\troot\t_\t_" },
    })
    fireEvent.click(load)
    expect(screen.queryByText(messages.errors.badFormat)).toBeNull()
    expect(diagram.textContent).toContain("Hi")
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(diagram.textContent).toContain("reads")
  })
})
