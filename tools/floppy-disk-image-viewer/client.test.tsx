import { DiscError, openFloppyImage } from "@workspace/disc-image"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/disc-image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/disc-image")>()),
  openFloppyImage: vi.fn(),
}))

afterEach(cleanup)

test("opens IMG and IMA images and explains unsupported or damaged input", async () => {
  const load = vi.mocked(openFloppyImage)
  load
    .mockRejectedValueOnce(new DiscError("unsupportedFilesystem"))
    .mockRejectedValueOnce(new DiscError("invalidImage"))
    .mockResolvedValueOnce({
      label: "ARCHIVE",
      root: { kind: "folder", name: "", list: async () => [] },
    })
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector('input[type="file"]')!
  const pick = (name: string) => {
    const file = new File([], name)
    fireEvent.change(input, { target: { files: [file] } })
    return file
  }

  pick("wrong.img")
  expect(await screen.findByText(messages.unsupportedFilesystem)).toBeTruthy()
  pick("damaged.ima")
  expect(await screen.findByText(messages.invalidImage)).toBeTruthy()
  const inputFile = pick("backup.IMA")
  expect(await screen.findByText("ARCHIVE")).toBeTruthy()
  expect(screen.getByText(messages.empty)).toBeTruthy()
  expect(load).toHaveBeenLastCalledWith(inputFile)
})
