import { test, expect } from "vitest"
import { split } from "./split"
const card =
  "BEGIN:VCARD\r\nVERSION:3.0\r\nFN:Sam\r\nTEL:123\r\nPHOTO;ENCODING=b:YW\r\n Jj\r\nEND:VCARD\r\n"
function run(source: string, size = 1) {
  return split({ file: new File([source], "all.vcf"), size })
}
test("keeps duplicate cards, custom fields, folded photos and original record order", async () => {
  const other = "BEGIN:VCARD\nVERSION:4.0\nFN:陈\nX-EXAMPLE:one\nEND:VCARD"
  const result = await run(card + card + other, 2)
  if (result.kind !== "ready") throw new Error(result.kind)
  expect(result.total).toBe(3)
  expect(result.files.map((f) => f.name)).toEqual([
    "contacts-0001.vcf",
    "contacts-0002.vcf",
  ])
  expect(await Promise.all(result.files.map((f) => f.text()))).toEqual([
    card + card,
    other + "\r\n",
  ])
})
test("rejects a partial export, invalid size or excessive input without partial results", async () => {
  expect(await run(card + "BEGIN:VCARD")).toEqual({ kind: "invalid" })
  expect(await run("BEGIN:VCARD\nVERSION:3.0\n" + card)).toEqual({
    kind: "invalid",
  })
  expect(await run(card, -1)).toEqual({ kind: "invalidSize" })
  expect(await run(card.repeat(2001))).toEqual({ kind: "tooMany", min: 2 })
  expect(await run(card.repeat(20001))).toEqual({ kind: "tooLarge" })
  const file = new File([], "big.vcf")
  Object.defineProperty(file, "size", { value: 33 * 1024 * 1024 })
  expect(await split({ file, size: 1 })).toEqual({ kind: "tooLarge" })
})
