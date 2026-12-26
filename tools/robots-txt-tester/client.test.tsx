import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import RobotsTxtTester from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

it("shows the winning rule and reevaluates every field", () => {
  render(<RobotsTxtTester messages={m} />)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText(m.allowed)).toBeTruthy()
  expect(screen.getByText("Allow: /shop/public/")).toBeTruthy()
  fill(m.url, "/shop/item")
  expect(screen.getByText(m.blocked)).toBeTruthy()
  fill(m.agent, "bingbot")
  expect(screen.getByText(m.noMatch)).toBeTruthy()
  fill(m.source, "Bad line\nUser-agent: *\nDisallow: /")
  expect(screen.getByText(m.ignored.replace("{n}", "1"))).toBeTruthy()
  fill(m.agent, "bot 1")
  expect(screen.getByText(m.invalidAgent)).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
})
it("reads local files and recovers from oversized or unreadable inputs", async () => {
  const { container } = render(<RobotsTxtTester messages={m} />)
  const input = container.querySelector('input[type="file"]')!
  const upload = (file: File) =>
    fireEvent.change(input, { target: { files: [file] } })
  click(m.example)
  fill(m.url, "/test")
  upload(new File([new Uint8Array(512001)], "robots.txt"))
  expect(screen.getByText(m.large)).toBeTruthy()
  fill(m.url, "/shop/item")
  expect(screen.getByText(m.blocked)).toBeTruthy()
  fill(m.url, "/test")
  expect(screen.getByText(m.allowed)).toBeTruthy()
  const broken = new File([], "robots.txt")
  broken.text = async () => {
    throw new Error("read")
  }
  upload(broken)
  expect(await screen.findByText(m.fileError)).toBeTruthy()
  upload(new File(["User-agent: *\nDisallow: /test"], "robots.txt"))
  expect(await screen.findByText(m.blocked)).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
})
