import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { build, empty } from "./mailto"
import Generator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
function generate(fields: Partial<typeof empty>) {
  return build({ ...empty, ...fields }, m.defaultLabel)
}
test("escapes URI delimiters once and uses CRLF in the message", () => {
  const { link } = generate({
    to: "info+qa@example.com, b@example.org",
    cc: "c@example.org",
    bcc: "d@example.org",
    subject: "A & B? #1",
    body: "你好\r\n100% +\n😀",
  })
  expect(link).toBe(
    "mailto:info%2Bqa@example.com,b@example.org?cc=c@example.org&bcc=d@example.org&subject=A%20%26%20B%3F%20%231&body=%E4%BD%A0%E5%A5%BD%0D%0A100%25%20%2B%0D%0A%F0%9F%98%80"
  )
})
test("works without recipients and without a query", () => {
  expect(generate({ subject: "Ask" }).link).toBe("mailto:?subject=Ask")
  expect(generate({ to: "a@example.org" }).html).toBe(
    '<a href="mailto:a@example.org">Email us</a>'
  )
  expect(generate({ label: "Example" }).link).toBeUndefined()
  expect(generate({ body: "\ud800" }).link).toBe("mailto:?body=%EF%BF%BD")
})
test("keeps user text inside the anchor and protects the href", () => {
  const label = 'Email <Team> & "Support"'
  const { link, html } = generate({
    to: "a?b@example.org",
    body: "&cc=other@example.org",
    subject: '"test"',
    label,
  })
  expect(html).toContain("&amp;body=%26cc%3D")
  const doc = new DOMParser().parseFromString(html!, "text/html")
  const anchor = doc.querySelector("a")!
  expect(anchor.textContent).toBe(label)
  expect(anchor.getAttribute("href")).toBe(link)
  expect(anchor.attributes.length).toBe(1)
  expect(anchor.children.length).toBe(0)
})
test("blocks invalid addresses and line breaks in headers", () => {
  const result = generate({
    to: "Sam <sam@example.org>",
    cc: "a@example.org,",
    bcc: "a@example.org\r\n",
    subject: "a\nb",
  })
  expect(result.errors).toEqual({
    to: "addressError",
    cc: "addressError",
    bcc: "headerError",
    subject: "headerError",
  })
  expect(result.link).toBeUndefined()
})
test("removes stale links and recovers after editing", () => {
  render(<Generator messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  const to = screen.getByLabelText(m.to)
  fireEvent.change(to, { target: { value: "bad" } })
  expect(screen.getByRole("alert").textContent).toBe(m.addressError)
  expect(screen.queryByText(m.copyLink)).toBeNull()
  fireEvent.change(to, { target: { value: "" } })
  expect(screen.getByLabelText(m.link).getAttribute("readonly")).not.toBeNull()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeDefined()
})

test("a pasted line break remains editable in every header", () => {
  render(<Generator messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  for (const name of [m.to, m.cc, m.bcc, m.subject]) {
    const field = screen.getByLabelText(name) as HTMLTextAreaElement
    fireEvent.change(field, { target: { value: "\n" } })
    expect(field.value).toBe("\n")
    expect(screen.getByRole("alert").textContent).toBe(m.headerError)
    fireEvent.change(field, { target: { value: "" } })
    expect(screen.getByLabelText(m.link)).toBeDefined()
  }
})
test("preserves literal percent escapes in the mailbox name", () => {
  expect(
    generate({ to: "a%40b+tag@example.org", cc: " c%40d@example.com " }).link
  ).toBe("mailto:a%2540b%2Btag@example.org?cc=c%2540d@example.com")
})
