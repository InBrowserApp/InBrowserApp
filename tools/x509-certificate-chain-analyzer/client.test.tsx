import { webcrypto } from "node:crypto"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import Client from "./client"
import * as chain from "./core/chain"
import { EXAMPLE } from "./example"
import messages from "./messages/en.json"

beforeEach(() => vi.stubGlobal("crypto", webcrypto))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function open() {
  return render(<Client messages={messages} language="en" />)
}
function editor() {
  return screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.bundle,
  })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

test("loads the example and shows chain checks with UTC dates", async () => {
  open()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.check })
      .disabled
  ).toBe(true)
  click(messages.example)
  expect(editor().value).toContain("BEGIN CERTIFICATE")
  expect(document.activeElement).toBe(editor())
  expect(await screen.findAllByText(messages.linked)).toHaveLength(2)
  expect(screen.getByText(messages.selfSigned)).toBeTruthy()
  expect(screen.getAllByText(messages.validFrom)).toHaveLength(3)
  click(messages.clear)
  expect(editor().value).toBe("")
  expect(screen.queryByText(messages.results)).toBeNull()
})

test("retains the editor contents when an incomplete PEM fails to parse", async () => {
  open()
  fireEvent.change(editor(), { target: { value: "incomplete" } })
  click(messages.check)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.invalid)
  expect(editor().value).toBe("incomplete")
  expect(editor().getAttribute("aria-invalid")).toBe("true")
  fireEvent.change(editor(), { target: { value: EXAMPLE } })
  click(messages.check)
  expect(await screen.findAllByText(messages.linked)).toHaveLength(2)
})

test("imports a PEM file and preserves source if the next file cannot be read", async () => {
  const { container } = open()
  const picker =
    container.querySelector<HTMLInputElement>('input[type="file"]')!
  const pickerClick = vi.spyOn(picker, "click")
  click(messages.open)
  expect(pickerClick).toHaveBeenCalledOnce()
  const file = new File([EXAMPLE], "chain.pem")
  fireEvent.change(picker, { target: { files: [file] } })
  expect(await screen.findAllByText(messages.linked)).toHaveLength(2)
  fireEvent.change(picker, {
    target: {
      files: [
        {
          text: async () => {
            throw new Error("Read error")
          },
        },
      ],
    },
  })
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.readError
  )
  expect(editor().value).toBe(EXAMPLE)
})

test("ignores completed and failed checks after the text has changed", async () => {
  let resolve!: (value: Awaited<ReturnType<typeof chain.inspectChain>>) => void
  let reject!: (error: Error) => void
  vi.spyOn(chain, "inspectChain")
    .mockImplementationOnce(
      () =>
        new Promise((next) => {
          resolve = next
        })
    )
    .mockImplementationOnce(
      () =>
        new Promise((_, fail) => {
          reject = fail
        })
    )
  open()
  click(messages.example)
  expect(screen.getByText(messages.checking)).toBeTruthy()
  fireEvent.change(editor(), { target: { value: "updated input" } })
  click(messages.check)
  fireEvent.change(editor(), { target: { value: "latest input" } })
  await act(async () => {
    resolve([])
    reject(new Error("Obsolete error"))
  })
  expect(editor().value).toBe("latest input")
  expect(screen.queryByText(messages.results)).toBeNull()
  expect(screen.queryByRole("alert")).toBeNull()
})
