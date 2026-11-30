// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("previews an APA bibliography and reports when the style omits input records", async () => {
  vi.stubGlobal(
    "URL",
    class extends URL {
      static override createObjectURL = () => "blob:references"
      static override revokeObjectURL = () => {}
    }
  )
  render(<Client messages={messages} lang="en" />)
  const input = screen.getByRole("textbox", { name: messages.paste })
  const target = screen.getByRole("combobox", { name: messages.output })
  const convert = screen.getByRole("button", { name: messages.convert })
  const personal = {
    id: "personal",
    type: "personal_communication",
    author: [{ family: "Doe", given: "Jane" }],
  }
  const book = {
    id: "book",
    type: "book",
    title: "Field notes",
  }
  fireEvent.change(target, { target: { value: "apa" } })
  fireEvent.change(input, {
    target: { value: JSON.stringify([personal, book]) },
  })
  fireEvent.click(convert)
  await screen.findByText("Shown: 1 of 2", {}, { timeout: 5000 })
  const preview = screen.getByRole("region", { name: messages.bibliography })
  expect(preview.querySelector("i")?.textContent).toBe("Field notes")
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download.getAttribute("download")).toBe("references.html")

  fireEvent.change(input, { target: { value: JSON.stringify(personal) } })
  expect(preview.querySelector(".csl-entry")).toBeNull()
  fireEvent.click(convert)
  await screen.findByText("Shown: 0 of 1")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copy })
      .disabled
  ).toBe(true)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.download })
      .disabled
  ).toBe(true)
}, 15_000)
