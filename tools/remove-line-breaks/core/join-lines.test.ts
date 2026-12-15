import { describe, expect, it } from "vitest"
import { joinLines } from "./join-lines"

const prose = { keepParagraphs: true, addSpaces: true }

describe("joining pasted text", () => {
  it("treats CRLF as one break and collapses runs of blank lines", () => {
    expect(joinLines("\n A  B \r\n\t C\r\n  \n\t\rD\rE \n ", prose)).toBe(
      "A  B C\n\nD E"
    )
  })

  it("distinguishes Unicode line and paragraph separators", () => {
    expect(joinLines("A\u2028B\u2029C", prose)).toBe("A B\n\nC")
  })

  it("keeps internal tabs, hyphens and punctuation when joining a URL", () => {
    expect(
      joinLines("  Link:\thttps://example.org/long-\npath?q=1\n\nNext", {
        ...prose,
        addSpaces: false,
      })
    ).toBe("Link:\thttps://example.org/long-path?q=1\n\nNext")
  })

  it("can make a single line with one space at each join", () => {
    expect(joinLines("A\n\n B\nC", { ...prose, keepParagraphs: false })).toBe(
      "A B C"
    )
  })

  it("returns no content for whitespace alone", () => {
    expect(joinLines("  \r\n\t\n ", prose)).toBe("")
  })
})
