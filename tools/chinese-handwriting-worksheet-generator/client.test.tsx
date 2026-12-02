import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"

import ChineseHandwritingWorksheetGenerator from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

it("keeps corrections for the current text and clears them when that text changes", () => {
  const { container } = render(
    <ChineseHandwritingWorksheetGenerator lang="en" messages={messages} />
  )
  const source = screen.getByRole("textbox", { name: messages.text })
  fireEvent.change(source, { target: { value: "银行银行" } })
  container.querySelector("details")!.open = true
  const readingAt = (row: number) =>
    screen.getByRole<HTMLInputElement>("textbox", {
      name: `Pinyin for 行 in row ${row}`,
    })

  fireEvent.change(readingAt(4), { target: { value: "hǎng" } })
  expect(readingAt(2).value).toBe("háng")
  fireEvent.change(screen.getByRole("combobox", { name: messages.paper }), {
    target: { value: "letter" },
  })
  expect(readingAt(4).value).toBe("hǎng")

  fireEvent.change(source, { target: { value: "我去银行，银行关门" } })
  expect(readingAt(4).value).toBe("háng")
  expect(readingAt(6).value).toBe("háng")
})
