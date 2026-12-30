import { cleanup, render, screen, fireEvent, act } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { parse } from "./core/diary"
import { example } from "./example"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("drills down to months, resets a replaced file and ignores cancelled work", () => {
  const copy = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText: copy } })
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
      target: { files: [new File([], "diary.csv")] },
    })
  const reply = (data: unknown) =>
    act(() => workers.at(-1)!.onmessage!(new MessageEvent("message", { data })))
  fireEvent.click(screen.getByText(m.example))
  reply(parse(example))
  screen.getByText("4,2 / 5")
  screen.getByText(m.years)
  expect(
    screen.getAllByRole("term").some((term) => term.textContent === m.undated)
  ).toBe(false)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2025" } })
  screen.getByText("3,75 / 5")
  screen.getByText(m.months)
  fireEvent.click(screen.getByText(m.copy))
  expect(copy).toHaveBeenCalledWith(expect.stringContaining("3,75 / 5"))
  pick()
  act(() => workers.at(-1)!.onerror!(new ErrorEvent("error")))
  screen.getByText(m.invalid)
  expect(screen.queryByRole("combobox")).toBeNull()
  pick()
  reply({ sample: "03/04/24", shortYear: true })
  screen.getByText(/2000–2099/)
  fireEvent.click(screen.getByText(m.mdy))
  reply(parse(example))
  fireEvent.click(screen.getByText(m.mdy))
  expect(screen.getByText(m.years)).toBeTruthy()
  pick()
  reply({ sample: "03/04/2024", shortYear: false })
  expect(screen.queryByText(/2000–2099/)).toBeNull()
  fireEvent.click(screen.getByText(m.dmy))
  reply(parse(example + "\n,Film,,,,,,"))
  screen.getByText(m.undated + " · 1")
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "undated" },
  })
  screen.getByText(m.dateHint)
  screen.getByText(m.none)
  expect(screen.queryByText(m.months)).toBeNull()
  fireEvent.click(screen.getByText(m.copy))
  expect(copy).toHaveBeenCalledWith(expect.stringContaining(m.none))
  pick()
  fireEvent.click(screen.getByText(m.clear))
  reply("invalid")
  expect(screen.queryByRole("alert")).toBeNull()
})
