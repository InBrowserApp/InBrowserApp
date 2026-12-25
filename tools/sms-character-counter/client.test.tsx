import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import SmsCharacterCounter from "./client"
import { countSms } from "./core/sms"
import m from "./messages/en.json"

afterEach(cleanup)

test.each([
  ["", 0, 160, 160],
  ["A".repeat(160), 1, 160, 0],
  ["A".repeat(161), 2, 153, 145],
  ["A".repeat(159) + "€", 2, 153, 145],
  ["€".repeat(80), 1, 160, 0],
  ["A".repeat(152) + "€" + "b".repeat(152), 3, 153, 152],
  ["字".repeat(70), 1, 70, 0],
  ["字".repeat(71), 2, 67, 63],
  ["🙂".repeat(35), 1, 70, 0],
  ["a".repeat(66) + "🙂" + "a".repeat(66), 3, 67, 66],
] as const)(
  "packs case %# without splitting pairs",
  (text, segments, capacity, remaining) => {
    expect(countSms(text)).toMatchObject({ segments, capacity, remaining })
  }
)
test("recounts the entire message in UTF-16 when it leaves GSM-7", () => {
  const text = "\nÄé£ΓΔ\f[\\]^{|}~€"
  expect(countSms(text)).toMatchObject({
    length: 26,
    characters: 16,
    unicode: false,
  })
  expect(countSms(text + "🙂’🙂")).toMatchObject({
    length: 21,
    characters: 19,
    unicode: true,
    special: ["🙂", "’"],
  })
})
test("selects the first complete character and resets without persisting text", () => {
  render(<SmsCharacterCounter messages={m} lang="en" />)
  const input = screen.getByLabelText(m.message) as HTMLTextAreaElement
  fireEvent.click(screen.getByText(m.example))
  expect(input.value).toBe(m.sample)
  fireEvent.change(input, { target: { value: "€🙂🙂" } })
  fireEvent.click(screen.getByText("U+1F642"))
  expect(document.activeElement).toBe(input)
  expect([input.selectionStart, input.selectionEnd]).toEqual([1, 3])
  fireEvent.change(input, { target: { value: "€" } })
  expect(screen.getByText(m.extended)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(input.value).toBe("")
  expect(
    (screen.getByText(m.copy).closest("button") as HTMLButtonElement).disabled
  ).toBe(true)
})

test("caps distinct examples without truncating the Unicode draft", () => {
  expect(countSms("一一二三四五六七🙂")).toMatchObject({
    special: ["一", "二", "三", "四", "五", "六"],
    characters: 9,
    length: 10,
    remaining: 60,
  })
})
