import { expect, test } from "vitest"
import { display, editedText } from "./edit"

test("preserves pasted line endings when inserting and replacing a selection", () => {
  const value = "a\r\nb\rc\nd"
  expect(editedText("", display(value), 7, value)).toBe(value)
  expect(editedText(value, "a\none\ntwo\nd", 9, "one\r\ntwo")).toBe(
    "a\r\none\r\ntwo\nd"
  )
  expect(editedText(value, "a\nb\nc\nd", 2, "\n")).toBe("a\nb\rc\nd")
})

test("keeps untouched breaks as the caret moves and characters are edited", () => {
  expect(editedText("abc", "abc!", 4, "")).toBe("abc!")
  expect(editedText("a\r\nb", "a\nbz", 4, "")).toBe("a\r\nbz")
  expect(editedText("a\r\nb", "z\na\nb", 2, "")).toBe("z\na\r\nb")
  expect(editedText("a\r\n\rb", "a\nb", 1, "")).toBe("a\rb")
  expect(editedText("a\r\n\rb", "a\nb", 2, "")).toBe("a\r\nb")
  expect(editedText("a\r\nb", "", 0, "")).toBe("")
})

test("does not collapse adjacent CR and LF into one visible line break", () => {
  expect(display(editedText("a\rb", "a\n\nb", 3, ""))).toBe("a\n\nb")
  expect(display(editedText("a\rX\nb", "a\n\nb", 2, ""))).toBe("a\n\nb")
})
