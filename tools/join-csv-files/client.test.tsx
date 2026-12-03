// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function upload(picker: HTMLInputElement, name: string, text: string) {
  fireEvent.change(picker, { target: { files: [new File([text], name)] } })
}

it("loads the example and exports only the selected view", async () => {
  render(<Client messages={m} lang="en" />)
  expect(screen.getByRole("button", { name: m.join })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const filter = screen.getByRole("combobox", { name: m.status })
  expect(screen.getByRole("cell", { name: "P-410" })).toBeTruthy()
  fireEvent.change(filter, { target: { value: "firstOnly" } })
  expect(screen.queryByRole("cell", { name: "P-410" })).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("joined-first-only.csv")
  expect((await blob.text()).trim()).toContain(
    "First file only,P-381,Keyboard,49.00,"
  )
})

it("handles differently named columns and recovers from malformed input", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const [first, second] = Array.from(
    container.querySelectorAll<HTMLInputElement>("input[type=file]")
  )
  upload(first!, "prices.csv", "SKU,Price\n001,3")
  upload(second!, "broken.csv", 'Code,Stock\n001,"broken')
  await screen.findByText(m.invalid)
  await screen.findByText("prices.csv")
  upload(second!, "stock.csv", "Code;Stock\n001;7")
  await screen.findByText("stock.csv")
  const pick = (side: string) =>
    within(screen.getByRole("group", { name: side })).getByRole("combobox", {
      name: m.keyColumn,
    })
  fireEvent.change(pick(m.first), { target: { value: "0" } })
  fireEvent.change(pick(m.second), { target: { value: "0" } })
  fireEvent.click(screen.getByRole("button", { name: m.join }))
  expect(screen.getByRole("cell", { name: "001" })).toBeTruthy()
  expect(screen.getByRole("cell", { name: "7" })).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox", { name: m.status }), {
    target: { value: "secondOnly" },
  })
  expect(screen.getByText(m.noRows)).toBeTruthy()
  expect(screen.queryByRole("button", { name: m.download })).toBeNull()
})

it("downloads rows beyond the preview", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const [first, second] = Array.from(
    container.querySelectorAll<HTMLInputElement>("input[type=file]")
  )
  upload(first!, "prices.csv", "SKU,Price\nA,4")
  const stock = Array.from({ length: 36 }, (_, index) => `A,${index + 1}`).join(
    "\n"
  )
  upload(second!, "stock.csv", `SKU,Stock\n${stock}`)
  await screen.findByText("prices.csv")
  await screen.findByText("stock.csv")
  fireEvent.click(screen.getByRole("button", { name: m.join }))
  expect(screen.getByText(m.preview.replace("{count}", "30"))).toBeTruthy()
  expect(screen.queryByRole("cell", { name: "36" })).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("joined.csv")
  expect((await blob.text()).trim()).toContain("Matched,A,4,36")
})
