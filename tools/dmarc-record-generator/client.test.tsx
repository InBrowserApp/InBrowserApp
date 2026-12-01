import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function fill(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

test("generates editable settings into separately copyable DNS values", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={messages} />)
  expect(screen.getByText("v=DMARC1; p=none")).toBeTruthy()
  fill(messages.domain, "example.com")
  fill(messages.reports, "reports@example.com")
  fill(messages.policy, "quarantine")
  expect(screen.getByText(messages.quarantineHelp)).toBeTruthy()
  fireEvent.click(screen.getByText(messages.advanced))
  fill(messages.subdomains, "reject")
  fill(messages.dkim, "s")
  fill(messages.spf, "s")
  fireEvent.click(screen.getByRole("button", { name: messages.copyName }))
  fireEvent.click(screen.getByRole("button", { name: messages.copyValue }))
  expect(writeText.mock.calls).toEqual([
    ["_dmarc.example.com"],
    [
      "v=DMARC1; p=quarantine; sp=reject; adkim=s; aspf=s; rua=mailto:reports@example.com",
    ],
  ])
  expect(await screen.findAllByText(messages.copied)).toHaveLength(2)
})

test("preserves edits and recovers both copy controls after validation errors", () => {
  render(<Client messages={messages} />)
  fill(messages.domain, "https://example.com")
  fill(messages.reports, "reports")
  expect(screen.getByText(messages.domainError)).toBeTruthy()
  expect(screen.getByText(messages.reportsError)).toBeTruthy()
  expect(
    screen.getByRole<HTMLInputElement>("textbox", { name: messages.reports })
      .value
  ).toBe("reports")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copyName })
      .disabled
  ).toBe(true)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copyValue })
      .disabled
  ).toBe(true)
  fill(messages.domain, "example.com")
  fill(messages.reports, "")
  expect(screen.queryByText(messages.domainError)).toBeNull()
  expect(screen.getByText(messages.reportsHelp)).toBeTruthy()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copyName })
      .disabled
  ).toBe(false)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copyValue })
      .disabled
  ).toBe(false)
  expect(screen.getByText("_dmarc.example.com")).toBeTruthy()
  expect(screen.getByText("v=DMARC1; p=none")).toBeTruthy()
})
