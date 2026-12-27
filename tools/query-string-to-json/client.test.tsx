import { renderToString } from "react-dom/server"
import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { sample, jsonSample } from "./core/convert"

afterEach(cleanup)

it("converts on edit, swaps valid results and keeps invalid text for correction", () => {
  render(<Client messages={m} />)
  const input = screen.getByLabelText<HTMLTextAreaElement>(m.query)
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.json)
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  click(m.example)
  expect(input.value).toBe(sample)
  expect(JSON.parse(output.value).tag).toEqual(["web", "api"])
  click(m.swap)
  expect(output.value).toBe(sample)
  expect(document.activeElement).toBe(input)
  change("oops")
  expect(screen.getByRole("status").textContent).toBe(m.invalidJson)
  expect(output.value).toBe("")
  click(m.clear)
  click(m.example)
  expect(input.value).toBe(jsonSample)
  expect(output.value).toBe("active=true&id=7&id=8")
  click(m.clear)
  click(m.swap)
  change(jsonSample)
  expect(screen.getByRole("status").textContent).toBe(m.switch)
  click(m.swap)
  expect(input.value).toBe(jsonSample)
  expect(output.value).toBe("active=true&id=7&id=8")
})

it("converts a URL pasted before hydration", () => {
  const tool = <Client messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(tool)
  screen.getByLabelText<HTMLTextAreaElement>(m.query).value =
    "wss://example.com/socket?channel=12#ignored"
  render(tool, { container, hydrate: true })
  expect(
    JSON.parse(screen.getByLabelText<HTMLTextAreaElement>(m.json).value)
  ).toEqual({ channel: "12" })
})
