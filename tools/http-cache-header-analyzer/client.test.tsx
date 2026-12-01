import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function open() {
  render(<Client messages={messages} language="en" />)
  return screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.input,
  })
}

test("loads and clears the example while keeping the editor focused", () => {
  const editor = open()
  expect(screen.queryByText(messages.browser)).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(screen.getByText("300 sec")).toBeTruthy()
  expect(screen.getByText("3,600 sec")).toBeTruthy()
  expect(screen.getByText('"app-42"')).toBeTruthy()
  expect(document.activeElement).toBe(editor)
  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  expect(editor.value).toBe("")
})

test("retains invalid input and lets the user correct it", () => {
  const editor = open()
  fireEvent.change(editor, { target: { value: "bad paste" } })
  expect(screen.getByRole("status").textContent).toBe(messages.invalid)
  expect(editor.value).toBe("bad paste")
  fireEvent.change(editor, {
    target: { value: "Cache-Control: private, no-cache, max-age=?" },
  })
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.getByText(messages.revalidate)).toBeTruthy()
  expect(screen.getByText(messages.noStore)).toBeTruthy()
  expect(screen.getByText(messages.privateNote)).toBeTruthy()
  expect(screen.getByText(messages.unknown)).toBeTruthy()
  expect(screen.getByText(messages.malformed)).toBeTruthy()
})

test("identifies responses without cache-related headers", () => {
  const editor = open()
  fireEvent.change(editor, { target: { value: "content-type: text/html" } })
  expect(screen.getAllByText(messages.unspecified)).toHaveLength(2)
  expect(screen.getByText(messages.noHeaders)).toBeTruthy()
})
