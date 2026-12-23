import { expect, it } from "vitest"
import { fits, merge, type Settings } from "./merge"
function run(
  input: (string | number[])[],
  separator: Settings["separator"] = "line",
  headings = false
) {
  return merge({
    files: input.map(
      (value, i) =>
        new File(
          [typeof value === "string" ? value : Uint8Array.from(value)],
          i + ".txt"
        )
    ),
    separator,
    headings,
  })
}
it("decodes each BOM independently and exports UTF-8", async () => {
  const result = await run([
    "\ufeff東京",
    [255, 254, 65, 0],
    [254, 255, 0, 66],
    "😀",
  ])
  expect(result.preview).toBe("東京\nA\nB\n😀")
  expect(new Uint8Array(await result.output!.arrayBuffer())).toEqual(
    new TextEncoder().encode("東京\nA\nB\n😀")
  )
})
it("keeps existing endings and pads only where needed", async () => {
  expect((await run(["a", "b\n", "c\r\n", "d\r", "e"])).preview).toBe(
    "a\nb\nc\r\nd\re"
  )
  expect(
    (await run(["a", "b\n", "c\r\n", "d\r", "e\n\n", "f"], "blank")).preview
  ).toBe("a\n\nb\n\nc\r\n\nd\r\n\ne\n\nf")
  expect((await run(["sun", "", "rise"], "none")).preview).toBe("sunrise")
  expect((await run(["", "b"], "none", true)).preview).toBe(
    "--- 0.txt ---\n--- 1.txt ---\nb"
  )
  expect((await run(["", ""])).output!.size).toBe(0)
})
it("rejects invalid text, marks every problem and limits batches", async () => {
  expect(await run(["ok", [255], "x\0y", [255, 254, 1]])).toEqual({
    invalid: [1, 2, 3],
    readFailed: false,
  })
  expect(fits([{ size: 20 * 1024 ** 2 } as File])).toBe(true)
  expect(fits([{ size: 20 * 1024 ** 2 + 1 } as File])).toBe(false)
  expect(fits(Array(101).fill(new File([], "a")))).toBe(false)
})
it("does not cut a surrogate pair or trim the download", async () => {
  const text = "x".repeat(7999)
  const result = await run([text + "😀", "y"])
  expect(result.partial).toBe(true)
  expect(result.preview).toBe(text)
  expect(await result.output!.text()).toBe(text + "😀\ny")
})
it("marks only the file that became unreadable", async () => {
  const unavailable = new File([], "unavailable.txt")
  unavailable.arrayBuffer = async () => {
    throw new Error("File changed")
  }
  expect(
    await merge({
      files: [new File(["ok"], "valid.txt"), unavailable],
      separator: "line",
      headings: false,
    })
  ).toEqual({ invalid: [1], readFailed: true })
})
