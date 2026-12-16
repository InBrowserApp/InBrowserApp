import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import Converter from "./client"
import messages from "./messages/en.json"

test("changes band roles and keeps selections when switching counts", () => {
  render(<Converter lang="en" messages={messages} />)
  screen.getByText("4.7 kΩ ±5%")
  fireEvent.click(screen.getByRole("radio", { name: "6" }))
  expect(screen.getAllByRole("combobox")).toHaveLength(6)
  fireEvent.change(screen.getByRole("combobox", { name: /Third digit/ }), {
    target: { value: "brown" },
  })
  screen.getByText("47.1 kΩ ±5%")
  fireEvent.change(
    screen.getByRole("combobox", { name: /Temperature coefficient/ }),
    {
      target: { value: "violet" },
    }
  )
  screen.getByText("±5 ppm/K")
  fireEvent.click(screen.getByRole("radio", { name: "3" }))
  expect(screen.getAllByRole("combobox")).toHaveLength(3)
  screen.getByText("4.7 kΩ ±20%")
  expect(screen.queryByText("±5 ppm/K")).toBeNull()
  fireEvent.click(screen.getByRole("radio", { name: "5" }))
  screen.getByText("47.1 kΩ ±5%")
  fireEvent.click(screen.getByRole("radio", { name: "6" }))
  screen.getByText("±5 ppm/K")
})
