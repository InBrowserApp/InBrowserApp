import { describe, expect, it } from "vitest"

import { dateOf, preferredDateOrder, readTranscript } from "./transcript"

describe("readTranscript", () => {
  it("rejects day numbers that would roll into the same month next year", () => {
    expect(
      readTranscript("[2026-01-366, 10:00] Alex: Hello!", "dayFirst").messages
    ).toHaveLength(0)
  })

  it("keeps long runs of whitespace in continuation lines", () => {
    const tabs = "\t".repeat(100_000)
    const body = "first\na" + tabs + "\n[14/05/2026," + tabs + "invalid] text"
    const chat = readTranscript(
      "14/05/2026, 09:30   - Sam: " + body,
      "dayFirst"
    )
    expect(chat.messages.map(({ text }) => text)).toEqual([body])
  })

  it("keeps Unicode line separators inside the original message", () => {
    const chat = readTranscript(
      "[14/05/2026, 09:30] Alex: A\u2028B\n14/05/2026, 09:31 - Sam: C\u2029D",
      "dayFirst"
    )
    expect(chat.messages.map((message) => message.text)).toEqual([
      "A\u2028B",
      "C\u2029D",
    ])
  })

  it("keeps Android system notices and multiline messages in source order", () => {
    const transcript = readTranscript(
      [
        "preamble",
        "\u200e28/02/24, 09:00 - Messages are end-to-end encrypted.",
        "29/02/24, 09:15 - Ana: Meet by the blue door: entrance A.",
        "",
        "Bring a map.",
        "01/03/24, 10:12 - Li: ",
        "",
      ].join("\r\n"),
      "monthFirst"
    )
    expect(transcript).toMatchObject({
      dateOrder: "dayFirst",
      ambiguous: false,
    })
    expect(
      transcript.messages.map(({ sender, text, time }) => ({
        sender,
        text,
        time,
      }))
    ).toEqual([
      {
        sender: null,
        text: "Messages are end-to-end encrypted.",
        time: "09:00",
      },
      {
        sender: "Ana",
        text: "Meet by the blue door: entrance A.\n\nBring a map.",
        time: "09:15",
      },
      { sender: "Li", text: "", time: "10:12" },
    ])
    expect(dateOf(transcript.messages[1]!, transcript.dateOrder)).toBe(
      "2024-02-29"
    )
  })

  it("uses evidence from the export to disambiguate month-first dates", () => {
    const chat = readTranscript(
      "[2/21/24, 11:04:10 PM] Alex: one\n[1/4/24, 12:00 AM] Alex: two",
      "dayFirst"
    )
    expect(chat).toMatchObject({ dateOrder: "monthFirst", ambiguous: false })
    expect(
      chat.messages.map((message) => [
        dateOf(message, chat.dateOrder),
        message.time,
      ])
    ).toEqual([
      ["2024-02-21", "23:04:10"],
      ["2024-01-04", "00:00"],
    ])
  })

  it("offers both orders when no date disambiguates them", () => {
    const chat = readTranscript(
      "[04/05/2026, 12:01 p. m.] Sam: Hello\r[10/10/26, 8:01 a. m.] Sam: Bye",
      "dayFirst"
    )
    expect(chat).toMatchObject({ ambiguous: true, dateOrder: "dayFirst" })
    expect(chat.messages.map(({ time }) => time)).toEqual(["12:01", "08:01"])
    expect(dateOf(chat.messages[0]!, "dayFirst")).toBe("2026-05-04")
    expect(dateOf(chat.messages[0]!, "monthFirst")).toBe("2026-04-05")
  })

  it("supports localized digits, separators and times without rewriting the message", () => {
    const chat = readTranscript(
      [
        "[２０２６年５月４日 下午 ８:２０:０１] 阿文: １２３",
        "[٢٤/٥/٢٠٢٦، ٨:٠٥ م] مريم: ١٢٣",
        "[๒๕๖๙/๕/๑๔, ๑๑:๐๕] Mali: Hi",
        "[๒๔/๕/๒๕๖๙, ๘:๐๕] Mali: สวัสดี",
        "[२६/५/२०२६, ८:०५] Anu: नमस्ते",
        "[۲۷/۵/۲۰۲۶, ۸:۰۵] Sam: سلام",
        "[2026. 5. 28. 오후 8:01] 민주: 안녕",
        "29.5.2026 klo 21.25.15 - Aino: Moi",
        "30.05.26 21.25.15: Aino: Moi",
        "31/05/2026 à 21:25 - Ana: Salut",
      ].join("\n"),
      "monthFirst"
    )
    expect(
      chat.messages.map((message) => [
        dateOf(message, chat.dateOrder),
        message.time,
        message.text,
      ])
    ).toEqual([
      ["2026-05-04", "20:20:01", "１２３"],
      ["2026-05-24", "20:05", "١٢٣"],
      ["2026-05-14", "11:05", "Hi"],
      ["2026-05-24", "08:05", "สวัสดี"],
      ["2026-05-26", "08:05", "नमस्ते"],
      ["2026-05-27", "08:05", "سلام"],
      ["2026-05-28", "20:01", "안녕"],
      ["2026-05-29", "21:25:15", "Moi"],
      ["2026-05-30", "21:25:15", "Moi"],
      ["2026-05-31", "21:25", "Salut"],
    ])
  })

  it("keeps a valid date if another row uses the other convention", () => {
    const chat = readTranscript(
      "31/1/26, 08:00 - Sam: January\n2/28/26, 08:00 - Sam: February",
      "dayFirst"
    )
    expect(chat.ambiguous).toBe(false)
    expect(dateOf(chat.messages[0]!, "monthFirst")).toBe("2026-01-31")
    expect(dateOf(chat.messages[1]!, "dayFirst")).toBe("2026-02-28")
  })

  it.each([
    "32/13/26, 10:00",
    "00/00/26, 10:00",
    "2026-04-31, 10:00",
    "2026-02-29, 10:00",
    "2026-01-02, 24:00",
    "2026-01-02, 23:60",
    "2026-01-02, 23:00:60",
    "2026-01-02, 00:00 AM",
    "2026-01-02, 13:00 AM",
    "2026-01-02, 03:00 invalid",
    "2026-01-02, PM 03:00 AM",
    "yesterday at noon",
  ])("does not parse an invalid header (%s)", (timestamp) => {
    expect(
      readTranscript(`[${timestamp}] Alex: text`, "dayFirst").messages
    ).toEqual([])
  })
})

describe("preferredDateOrder", () => {
  it("adapts the fallback to the browser locale", () => {
    expect(preferredDateOrder("en-US")).toBe("monthFirst")
    expect(preferredDateOrder("en-GB")).toBe("dayFirst")
  })
})
