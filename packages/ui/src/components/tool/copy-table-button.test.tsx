import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { CopyTableButton } from "./copy-table-button"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it("copies the latest table with empty fields, literal identifiers, and quoted cells", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.spyOn(navigator, "clipboard", "get").mockReturnValue({
    writeText,
  } as unknown as Clipboard)
  const rows = [
    ["001", "", "two\nlines"],
    ["", "=1+1", 'say "hi"'],
  ]
  render(
    <CopyTableButton
      rows={() => rows}
      messages={{
        copyData: "Copy data",
        dataCopied: "Copied",
        dataCopyFailed: "Failed",
      }}
    />
  )
  fireEvent.click(screen.getByRole("button", { name: "Copy data" }))
  expect(await screen.findByText("Copied")).toBeTruthy()
  expect(writeText).toHaveBeenCalledExactlyOnceWith(
    '\'001\t\t"two\nlines"\r\n\t\'=1+1\t"say ""hi"""'
  )
})
