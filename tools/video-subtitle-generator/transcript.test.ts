import { expect, it } from "vitest"
import { transcriptFile } from "./transcript"

it("joins consecutive edited captions in paragraphs and removes subtitle markup", () => {
  expect(
    transcriptFile([
      { start: 0, end: 1000, text: "<i>The project</i>\nstarts" },
      { start: 1000, end: 1800, text: "on Friday." },
      {
        start: 3500,
        end: 4200,
        text: '{\\an8}<font color="red">Next &amp; final</font><br>topic.',
      },
    ])
  ).toBe("The project starts on Friday.\n\nNext & final topic.\n")
})

it("joins wrapped CJK and Thai text and attaches punctuation naturally", () => {
  expect(
    transcriptFile([
      { start: 0, end: 500, text: "這是\n中文" },
      { start: 600, end: 1000, text: "，對。" },
      { start: 3000, end: 4000, text: "สวัสดี" },
      { start: 4100, end: 4500, text: "ครับ" },
    ])
  ).toBe("這是中文，對。\n\nสวัสดีครับ\n")
})

it("keeps known starts in order and places untimed text beside its preceding cue", () => {
  expect(
    transcriptFile([
      { start: 6100, end: 7000, text: "Résumé 🎙️" },
      { start: NaN, end: 7400, text: "End of notes." },
      { start: 0, end: 1400, text: "שלום < 3" },
    ])
  ).toBe("שלום < 3\n\nRésumé 🎙️\n\nEnd of notes.\n")
  expect(transcriptFile([{ start: 0, end: 1000, text: "<b>  </b>" }])).toBe("")
})

it("breaks long passages at cue boundaries even without punctuation", () => {
  const long = "words ".repeat(120).trim()
  expect(
    transcriptFile([
      { start: 0, end: 4000, text: long },
      { start: 500, end: 2400, text: "Then" },
      { start: 2500, end: 3200, text: ", the next thought ends." },
    ])
  ).toBe(long + "\n\nThen, the next thought ends.\n")
})
