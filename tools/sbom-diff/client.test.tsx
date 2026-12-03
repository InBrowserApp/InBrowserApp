import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { examples } from "./example"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it("filters the sample, exports all changes and swaps the release direction", async () => {
  render(<Client messages={m} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(screen.getByText("chalk")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.filter), {
    target: { value: "added" },
  })
  expect(screen.queryByText("chalk")).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  const [report, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("sbom-diff.csv")
  const text = await report.text()
  expect(text).toContain("Added,nanoid,pkg:npm/nanoid,,5.0.9")
  expect(text).toContain("Upgraded,chalk,pkg:npm/chalk,5.3.0,5.4.1")
  fireEvent.click(screen.getByRole("button", { name: m.swap }))
  expect(screen.getByLabelText(m.filter)).toHaveProperty("value", "all")
  expect(screen.getByText(m.downgraded, { selector: "p" })).toBeTruthy()
})

it("recovers one invalid input and detects equal inventories", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const [previous, next] = container.querySelectorAll("input")
  fireEvent.change(previous!, {
    target: { files: [new File(["invalid"], "broken.json")] },
  })
  expect((await screen.findByRole("alert")).textContent).toContain(m.invalid)
  const content = JSON.stringify(examples.before)
  fireEvent.change(previous!, {
    target: { files: [new File([content], "previous.json")] },
  })
  fireEvent.change(next!, {
    target: { files: [new File([content], "next.json")] },
  })
  expect(await screen.findByText(m.empty)).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
})

it("paginates a long change list", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const [previous, next] = container.querySelectorAll("input")
  const bom = (components: { name: string }[]) =>
    JSON.stringify({ bomFormat: "CycloneDX", specVersion: "1.6", components })
  fireEvent.change(previous!, {
    target: { files: [new File([bom([])], "previous.json")] },
  })
  const components = Array.from({ length: 27 }, (_, index) => ({
    name: "package-" + index,
  }))
  fireEvent.change(next!, {
    target: { files: [new File([bom(components)], "next.json")] },
  })
  await screen.findByText("1–25 / 27")
  fireEvent.click(screen.getByRole("button", { name: m.next }))
  expect(screen.getByText("26–27 / 27")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.previous }))
  expect(screen.getByText("1–25 / 27")).toBeTruthy()
})
