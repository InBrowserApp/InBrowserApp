import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import RandomTeamGenerator from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (role: string, value: string) =>
  fireEvent.change(screen.getByRole(role), { target: { value } })

test("loads an example, redraws teams and invalidates stale results on edits", () => {
  render(<RandomTeamGenerator lang="en" messages={messages} />)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.generate })
      .disabled
  ).toBe(true)
  click(messages.example)
  fill("spinbutton", "3")
  expect(screen.getByText("Teams: 3 · People per team: 3–4")).toBeTruthy()
  click(messages.generate)
  expect(
    screen
      .getAllByRole("article")
      .map((card) => card.querySelectorAll("li").length)
  ).toEqual([4, 3, 3])
  click(messages.shuffle)
  expect(screen.getAllByRole("listitem")).toHaveLength(10)
  fill("spinbutton", "11")
  expect(screen.queryByRole("article")).toBeNull()
  expect(screen.getByRole("alert").textContent).toContain("10")
  fill("combobox", "size")
  expect(screen.queryByRole("alert")).toBeNull()
  fill("spinbutton", "0")
  expect(screen.getByRole("alert").textContent).toBe(messages.invalidSize)
  fill("spinbutton", "4")
  click(messages.generate)
  expect(screen.getAllByRole("article")).toHaveLength(3)
  click(messages.clear)
  expect(screen.queryByRole("article")).toBeNull()
  expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe("")
})

test("copy contains exactly the displayed group assignment including duplicates", async () => {
  const clipboard = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue()
  render(<RandomTeamGenerator lang="en" messages={messages} />)
  fill("textbox", "Sam\n  \nMina\nSam\nAlex")
  click(messages.generate)
  const labels = screen.getAllByRole("listitem").map((item) => item.textContent)
  expect([...labels].sort()).toEqual(["Alex", "Mina", "Sam", "Sam"])
  click(messages.copy)
  await waitFor(() =>
    expect(clipboard).toHaveBeenCalledWith(
      "Team 1\n" +
        labels.slice(0, 2).join("\n") +
        "\n\nTeam 2\n" +
        labels.slice(2).join("\n")
    )
  )
  expect(screen.getByRole("button", { name: messages.copied })).toBeTruthy()
  click(messages.shuffle)
  expect(screen.queryByRole("button", { name: messages.copied })).toBeNull()
  expect(screen.getByRole("button", { name: messages.copy })).toBeTruthy()
  fill("combobox", "size")
  expect(screen.queryByRole("button", { name: messages.copy })).toBeNull()
})
