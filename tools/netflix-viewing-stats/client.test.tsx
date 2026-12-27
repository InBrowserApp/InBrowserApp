import { cleanup, render, screen, fireEvent, act } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { parse } from "./core/history"
import { example } from "./example"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("filters by year, replaces a file and ignores cancelled imports", () => {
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
  const { container } = render(<Client lang="en" messages={m} />)
  const pick = () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([], "history.csv")] },
    })
  const reply = (data: unknown) =>
    act(() => workers.at(-1)!.onmessage!(new MessageEvent("message", { data })))
  fireEvent.click(screen.getByText(m.example))
  reply(parse(example))
  screen.getByText(m.years)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2025" } })
  screen.getByText(m.months)
  expect(screen.getAllByRole("definition")[0]?.textContent).toBe("14")
  pick()
  reply({ sample: "03/04/24" })
  const choice = screen.getByText(m.dmy)
  choice.focus()
  fireEvent.click(choice)
  expect(document.activeElement).toBe(choice)
  reply(parse("Title,Date\nA,03/04/24", "dmy"))
  const imports = workers.length
  fireEvent.click(choice)
  expect(workers).toHaveLength(imports)
  expect(screen.getByText(m.dmy).getAttribute("aria-pressed")).toBe("true")
  pick()
  reply("dates")
  screen.getByText(m.dates)
  expect(screen.queryByRole("combobox")).toBeNull()
  pick()
  fireEvent.click(screen.getByText(m.clear))
  reply("invalid")
  expect(screen.queryByRole("alert")).toBeNull()
})
