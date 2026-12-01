import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function open() {
  return render(<Client messages={messages} language="en" />)
}
function editor() {
  return screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.headers,
  })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

test("shows the recorded route, timezone-normalized delay, and original Received field", () => {
  open()
  click(messages.example)
  expect(document.activeElement).toBe(editor())
  expect(screen.getAllByText("42 sec")).toHaveLength(2)
  const timeline = screen.getByRole("region", { name: messages.timeline })
  const hops = within(timeline).getAllByRole("listitem")
  expect(hops[0]?.textContent).toContain("outbound.example.net")
  expect(hops[1]?.textContent).toContain("inbound.example.org")
  expect(hops[1]?.querySelector("pre")?.textContent).toContain(
    "Received: from outbound.example.net"
  )
  click(messages.clear)
  expect(editor().value).toBe("")
  expect(screen.queryByRole("region", { name: messages.timeline })).toBeNull()
})

test("retains bad input and distinguishes headers with no recorded hops", () => {
  open()
  fireEvent.change(editor(), { target: { value: "not a header" } })
  expect(screen.getByRole("status").textContent).toBe(messages.invalid)
  expect(editor().value).toBe("not a header")
  fireEvent.change(editor(), { target: { value: "Subject: no trace" } })
  expect(screen.getByRole("status").textContent).toBe(messages.empty)
  fireEvent.change(editor(), {
    target: {
      value:
        "Received:; invalid\nReceived: by gateway.example; 1 Dec 2026 13:00 GMT",
    },
  })
  expect(screen.getAllByText(messages.unknown).length).toBeGreaterThan(1)
  expect(screen.queryByRole("status")).toBeNull()
})

test("reads headers from a local EML and preserves them if a file read fails", async () => {
  const { container } = open()
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  const headers = "Received: by gateway.example; 1 Dec 2026 12:00 GMT"
  const file = new File(
    [headers + "\r\n\r\nReceived: by ignored-body.example"],
    "message.eml"
  )
  fireEvent.change(input, { target: { files: [file] } })
  expect(
    await screen.findByRole("region", { name: messages.timeline })
  ).toBeTruthy()
  expect(editor().value).toBe(headers)
  expect(screen.queryByText(messages.elapsed)).toBeNull()
  fireEvent.change(input, {
    target: {
      files: [
        {
          text: async () => {
            throw new Error("Unreadable")
          },
        },
      ],
    },
  })
  expect((await screen.findByRole("status")).textContent).toBe(
    messages.readError
  )
  expect(editor().value).toBe(headers)
})

test("explains recorded time going backward", () => {
  open()
  fireEvent.change(editor(), {
    target: {
      value:
        "Received: from relay by delivery; 1 Dec 2026 12:00 GMT\nReceived: from sender by relay; 1 Dec 2026 12:01 GMT",
    },
  })
  expect(screen.getByText(messages.earlier)).toBeTruthy()
})
