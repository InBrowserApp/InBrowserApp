import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it("shows missing entries first and downloads all groups, including collapsed ones", async () => {
  render(<Client messages={m} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(await screen.findByText("route-helpers")).toBeTruthy()
  const missing = screen.getByText("route-helpers").closest("details")
  expect(missing).toHaveProperty("open", true)
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("sbom-license-report.csv")
  const csv = await blob.text()
  expect(csv).toContain("route-helpers")
  expect(csv).toContain("MIT OR Apache-2.0")
  expect(csv).toContain("trail-colors")
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(screen.getByText(m.drop)).toBeTruthy()
})

it("recovers from a bad file and distinguishes an empty inventory", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const picker = container.querySelector("input[type=file]")!
  fireEvent.change(picker, {
    target: { files: [new File(["bad"], "bad.json")] },
  })
  expect(await screen.findByText(m.invalid)).toBeTruthy()
  expect(screen.getByText("bad.json")).toBeTruthy()
  fireEvent.change(picker, {
    target: {
      files: [
        new File(['{"spdxVersion":"SPDX-2.2","packages":[]}'], "empty.json"),
      ],
    },
  })
  expect(await screen.findByText(m.empty)).toBeTruthy()
  expect(screen.queryByRole("button", { name: m.download })).toBeNull()
})
