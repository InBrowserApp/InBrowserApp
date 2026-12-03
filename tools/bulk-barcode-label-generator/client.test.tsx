import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function load(source: string) {
  fireEvent.change(
    screen.getByLabelText(messages.chooseFile, { selector: "input" }),
    {
      target: { files: [new File([source], "inventory.csv")] },
    }
  )
}

function select(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

test("imports a mapped CSV, pages its labels and prints the whole batch", async () => {
  render(<Client lang="en" messages={messages} />)
  expect(screen.getByText(messages.sampleName)).toBeTruthy()
  expect(screen.getByText(messages.firstLabel)).toBeTruthy()
  expect(screen.getByText("Labels 12 · Sheets 1")).toBeTruthy()
  load(
    "Product,SKU\n" +
      Array.from({ length: 31 }, (_, i) => `Item ${i + 1},SKU-${i + 1}`).join(
        "\n"
      )
  )
  await screen.findByText("inventory.csv")
  expect(screen.getByLabelText(messages.dataColumn)).toHaveProperty(
    "value",
    "1"
  )
  expect(screen.getByLabelText(messages.textColumn)).toHaveProperty(
    "value",
    "0"
  )
  fireEvent.click(screen.getByRole("button", { name: messages.next }))
  expect(screen.getByText("Sheet 2 of 2")).toBeTruthy()
  expect(screen.getByRole("img", { name: "SKU-31" })).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.previous }))
  expect(screen.getByText("Sheet 1 of 2")).toBeTruthy()

  select(messages.layout, "a4")
  expect(screen.getByText("Sheet 1 of 3")).toBeTruthy()
  const print = vi.fn(() => window.dispatchEvent(new Event("beforeprint")))
  vi.stubGlobal("print", print)
  fireEvent.click(screen.getByRole("button", { name: messages.print }))
  expect(print).toHaveBeenCalledOnce()
  expect(document.querySelectorAll(".bc-sheet-print")).toHaveLength(3)
  expect(document.querySelectorAll(".bc-print svg")).toHaveLength(31)
  act(() => window.dispatchEvent(new Event("afterprint")))
  expect(document.querySelector(".bc-print")).toBeNull()
})

test("remaps a bad column and leaves the current sheet intact after failed imports", async () => {
  render(<Client lang="zh-CN" messages={messages} />)
  load("Item,SKU\n箱,0001\n杯,0002")
  await screen.findByText("inventory.csv")
  select(messages.dataColumn, "0")
  expect(screen.getByText(messages.noLabels)).toBeTruthy()
  expect(screen.getByText("CSV rows skipped · 2")).toBeTruthy()
  select(messages.format, "QR")
  select(messages.textColumn, "-1")
  expect(screen.getByRole("img", { name: "箱" })).toBeTruthy()
  load("Name\n")
  expect((await screen.findByRole("alert")).textContent).toBe(messages.emptyCsv)
  load("Name\nCup,Extra")
  expect(
    await screen.findByText("Check the CSV near row 2.", { exact: false })
  ).toBeTruthy()
  load('Name\n"unclosed')
  await screen.findByText(messages.fileError)
  expect(screen.getByRole("img", { name: "箱" })).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.useSample }))
  expect(screen.getByText(messages.sampleName)).toBeTruthy()
})
