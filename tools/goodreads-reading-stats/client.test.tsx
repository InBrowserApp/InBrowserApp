import { cleanup, render, screen, fireEvent, act } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { parse } from "./core/library"
import { example } from "./example"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("drills down to months, resets a replaced file and ignores cancelled work", () => {
  const workers: Worker[] = []
  vi.stubGlobal(
    "Worker",
    class {
      postMessage() {
        workers.push(this as unknown as Worker)
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="de" messages={m} />)
  const pick = () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([], "books.csv")] },
    })
  const reply = (data: unknown) =>
    act(() => workers.at(-1)!.onmessage!(new MessageEvent("message", { data })))
  fireEvent.click(screen.getByText(m.example))
  reply(parse(example))
  screen.getByText("1.686")
  screen.getByText(m.years)
  expect(
    screen.getAllByRole("term").some((term) => term.textContent === m.undated)
  ).toBe(false)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2025" } })
  screen.getByText("4,5 / 5")
  screen.getByText(m.months)
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "undated" },
  })
  expect(screen.queryByText(m.months)).toBeNull()
  pick()
  reply("invalid")
  screen.getByText(m.invalid)
  expect(screen.queryByRole("combobox")).toBeNull()
  pick()
  reply(
    parse(
      "Author,My Rating,Number of Pages,Date Read,Exclusive Shelf\n,0,,,read"
    )
  )
  screen.getByText(m.none)
  expect(screen.queryByText(m.years)).toBeNull()
  screen.getByText(m.undated + " · 1")
  pick()
  fireEvent.click(screen.getByText(m.clear))
  reply("invalid")
  expect(screen.queryByRole("alert")).toBeNull()
})
