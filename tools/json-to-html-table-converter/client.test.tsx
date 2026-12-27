import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Tool from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const code = () =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name: m.code }).value

test("keeps a paste before hydration and escapes headers and values in the fragment and page", async () => {
  const tool = <Tool messages={m} lang="fr" />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(tool)
  const source =
    '[{"<b>":"<img src=x>&amp;","user":{"id":9007199254740993}},{"note":"A\\nB"}]'
  screen.getByLabelText<HTMLTextAreaElement>(m.input).value = source
  render(tool, { container, hydrate: true })
  expect(screen.getByText("9007199254740993")).toBeTruthy()
  expect(screen.getByText("user.id")).toBeTruthy()
  click(m.code)
  expect(code()).toMatch(/^<table>[^]*<\/table>$/)
  expect(code()).toContain("A<br>B")
  click(m.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("table.html")
  expect(file.type).toContain("text/html")
  const html = await file.text()
  expect(html).toContain(code())
  const doc = new DOMParser().parseFromString(html, "text/html")
  expect(doc.documentElement.lang).toBe("fr")
  expect(doc.querySelector("style")?.textContent).toContain(
    "white-space:pre-wrap"
  )
  expect(code()).not.toContain("<style>")
  expect(doc.querySelector("img,b")).toBeNull()
  expect(
    [...doc.querySelectorAll("thead th[scope=col]")].map(
      (cell) => cell.textContent
    )
  ).toEqual(["<b>", "user.id", "note"])
  expect(
    [...doc.querySelectorAll("tbody td")].map((cell) => cell.textContent)
  ).toEqual(["<img src=x>&amp;", "9007199254740993", "", "", "", "AB"])
})

test("updates the preview and removes stale exports on errors", () => {
  render(<Tool messages={m} lang="en" />)
  click(m.example)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.getByText('{"city":"Oslo"}')).toBeTruthy()
  click(m.code)
  expect(code()).toContain('<td>{"city":"Oslo"}</td>')
  fireEvent.change(screen.getByLabelText(m.input), { target: { value: "[1]" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalidRecords)
  for (const name of [m.copy, m.download])
    expect(screen.getByRole("button", { name })).toHaveProperty(
      "disabled",
      true
    )
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
})
