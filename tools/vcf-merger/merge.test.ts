import { expect, test } from "vitest"
import { readVcards } from "@workspace/vcard/read"
import { mergeCards, readCards } from "./merge"
import { sampleFiles } from "./sample"

const duplicate =
  [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Chen;Avery;;;",
    "FN:Avery Chen",
    "EMAIL:avery@example.test",
    "TEL;TYPE=WORK:+1 415 555 0106",
    "TEL;TYPE=HOME:+1 415 555 0139",
    "item1.X-ABLabel:Workshop",
    "PHOTO;ENCODING=b;TYPE=PNG:AAEC",
    "NOTE:Walk to the workshop beside the station",
    "END:VCARD",
  ].join("\r\n") + "\r\n"

test("keeps the original card when dropping copies with different line endings or folds", async () => {
  const alternate = duplicate
    .replaceAll("\r\n", "\n")
    .replace("beside the station", "beside\n  the station")
  const distinct = duplicate.replace("TYPE=HOME", "TYPE=CELL")
  const first = await readCards(new Blob(["\uFEFF", duplicate, duplicate]))
  const second = await readCards(new Blob([alternate, "\n", distinct]))
  const cards = [...first, ...second]
  const { output, duplicates } = mergeCards(cards, true)
  expect(duplicates).toBe(2)
  expect(await new Blob(output).text()).toBe(duplicate + distinct)
  expect(mergeCards(cards, false).output).toHaveLength(4)
})

test("retains legacy bytes, QP soft wraps and mixed vCard versions", async () => {
  const legacy = new Blob([
    "BEGIN:VCARD\r\nVERSION:2.1\r\nFN;CHARSET=ISO-8859-1:Jos",
    Uint8Array.of(0xe9),
    "\r\nNOTE;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:See=\r\nEND:VCARD\r\nEND:VCARD\r\n",
  ])
  const modern =
    "BEGIN:VCARD\nVERSION:4.0\nFN:Élise Tan\nKIND:individual\nEND:VCARD"
  const cards = await readCards(new Blob([legacy, modern]))
  expect(cards).toHaveLength(2)
  expect(await cards[0]?.bytes.arrayBuffer()).toEqual(
    await legacy.arrayBuffer()
  )
  expect(await cards[1]?.bytes.text()).toBe(modern + "\r\n")
  expect(
    await readCards(new Blob(mergeCards(cards, true).output))
  ).toHaveLength(2)
})

test.each(["AGENT:", "AGENT:\r\n"])(
  "preserves complete nested vCards in legacy %s fields",
  async (agent) => {
    const source = [
      "BEGIN: VCARD",
      "FN:Agent owner",
      "NOTE;ENCODING=QUOTED-PRINTABLE:Text=",
      "END:VCARD",
      agent + "BEGIN:VCARD",
      "VERSION:2.1",
      "FN:Agent",
      "END:VCARD",
      "VERSION: 2.1",
      "END: VCARD",
      "",
    ].join("\r\n")
    const cards = await readCards(new Blob([source]))
    expect(cards).toHaveLength(1)
    expect(await cards[0]?.bytes.text()).toBe(source)
  }
)

test.each([
  "Not a contact file",
  "BEGIN:VCARD\nVERSION:3.0\nFN:Missing end",
  duplicate + "BEGIN:VCARD\nVERSION:3.0\nFN:Missing end",
  "BEGIN:VCARD\nEND:VCARD\n",
])("rejects a file without complete vCard records", async (source) => {
  await expect(readCards(new Blob([source]))).rejects.toThrow("invalid")
})

test("the two sample files produce a three-contact file that reopens", async () => {
  const inputs = (
    await Promise.all(sampleFiles().map((file) => readCards(file)))
  ).flat()
  const result = mergeCards(inputs, true)
  expect(result.duplicates).toBe(1)
  expect(
    readVcards(await new Blob(result.output).text()).map(
      (card) => card.fullName
    )
  ).toEqual(["Avery Chen", "Sam Rivera", "Noa Patel"])
})
