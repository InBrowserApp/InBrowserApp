import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { blank, generate } from "./core/tags"
import Generator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("preserves literal text when parsed as HTML, including reserved characters", () => {
  const title = 'A & B </title> <em>"hello"</em>'
  const page = "https://example.com/herbs?a=1&b=2"
  const image = "https://example.com/photo.png?x=1&y=2#crop"
  const alt = 'Green "herbs" & pots'
  const { html } = generate({
    title,
    page: page + "#comments",
    image,
    description: "one\n two",
    alt,
  })
  const doc = new DOMParser().parseFromString(html, "text/html")
  expect(doc.title).toBe(title)
  expect(doc.querySelector("em")).toBeNull()
  expect(doc.querySelector("link")?.getAttribute("href")).toBe(page)
  expect(
    doc.querySelector("meta[name=description]")?.getAttribute("content")
  ).toBe("one two")
  for (const [key, value] of Object.entries({
    "og:title": title,
    "og:type": "website",
    "og:image": image,
    "og:url": page,
    "og:image:alt": alt,
    "twitter:image:alt": alt,
    "twitter:card": "summary_large_image",
  })) {
    expect(
      doc
        .querySelector(
          `meta[${key.startsWith("og") ? "property" : "name"}="${key}"]`
        )
        ?.getAttribute("content")
    ).toBe(value)
  }
})
test("omits empty tags and rejects non-web addresses and credentials", () => {
  const draft = { ...blank, title: "Guide" }
  expect(generate(draft).html).toBe("<title>Guide</title>")
  for (const url of [
    "//example.com",
    "https://",
    "http://a b",
    "https://a:123456",
    "https://user@example.com",
    "https://:secret@example.com",
    "file:///draft",
  ]) {
    expect(generate({ ...draft, page: url })).toMatchObject({
      html: "",
      errors: { page: "invalid" },
    })
  }
  expect(
    generate({ ...draft, image: "https://example.com/cover.jpg" }).errors.page
  ).toBe("pageRequired")
  expect(
    generate({
      ...draft,
      page: "https://example.com",
      image: "https://example.com/p",
    }).html
  ).not.toContain("image:alt")
})
test("tries and clears a sample, blocks incomplete output and copies corrected HTML", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Generator messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  expect(screen.getByRole("code").textContent).toContain(m.sampleAlt)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.title))
  edit(m.description, "A & B")
  expect(screen.getByText(m.titleRequired)).toBeTruthy()
  edit(m.title, "Guide")
  edit(m.image, "cover.png")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  edit(m.image, "")
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    '<title>Guide</title>\n<meta name="description" content="A &amp; B">'
  )
})

test("keeps an omitted description out of the title-only preview", () => {
  render(<Generator messages={m} />)
  fireEvent.change(screen.getByLabelText(m.title), {
    target: { value: "Just a title" },
  })
  expect(screen.getAllByText(m.description)).toHaveLength(1)
  expect(screen.getByRole("code").textContent).toBe(
    "<title>Just a title</title>"
  )
})

test("drops the sample alt on image replacement and clears hidden text with the URL", () => {
  render(<Generator messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const change = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  change(m.image, "https://example.org/new.jpg")
  expect(screen.getByLabelText(m.alt)).toHaveProperty("value", "")
  change(m.alt, "Photo")
  change(m.image, "https://example.org/new.png")
  expect(screen.getByLabelText(m.alt)).toHaveProperty("value", "Photo")
  for (const key of [m.image, m.page, m.description, m.title]) change(key, "")
  expect(screen.getByRole("button", { name: m.example })).toBeTruthy()
})
