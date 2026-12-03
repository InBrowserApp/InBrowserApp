// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"

import Client from "./client"
import english from "./messages/en.json"

afterEach(cleanup)

it("keeps failed input, clears stale results and recovers with the example", () => {
  render(<Client messages={english} lang="en" />)
  const input = screen.getByLabelText(english.inputLabel)
  const inspect = screen.getByRole("button", { name: english.inspect })
  expect(inspect).toHaveProperty("disabled", true)

  fireEvent.change(input, { target: { value: "<Response" } })
  fireEvent.click(inspect)
  expect(screen.getByRole("alert").textContent).toBe(english.invalidXml)
  expect(input).toHaveProperty("value", "<Response")

  fireEvent.click(screen.getByRole("button", { name: english.sample }))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByText("Assertion 1")).toBeTruthy()
  expect(screen.getByText(english.xml, { selector: "summary" })).toBeTruthy()

  fireEvent.change(input, {
    target: {
      value: '<Response xmlns="urn:oasis:names:tc:SAML:2.0:protocol"/>',
    },
  })
  expect(screen.queryByText("Assertion 1")).toBeNull()
  fireEvent.click(inspect)
  expect(screen.getByText(english.noAssertions)).toBeTruthy()

  fireEvent.click(screen.getByRole("button", { name: english.clear }))
  expect(input).toHaveProperty("value", "")
  expect(screen.getByText(english.empty)).toBeTruthy()
})

it("shows encrypted assertions as a distinct result state", () => {
  render(<Client messages={english} lang="en" />)
  fireEvent.change(screen.getByLabelText(english.inputLabel), {
    target: {
      value:
        '<Response xmlns="urn:oasis:names:tc:SAML:2.0:protocol"><EncryptedAssertion xmlns="urn:oasis:names:tc:SAML:2.0:assertion"/></Response>',
    },
  })
  fireEvent.click(screen.getByRole("button", { name: english.inspect }))
  expect(screen.getByText(english.encrypted)).toBeTruthy()
})
