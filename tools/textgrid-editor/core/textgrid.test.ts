import { describe, expect, it } from "vitest"
import { decodeTextGrid, formatTextGrid, parseTextGrid } from "./textgrid"
import { example, type TextGrid } from "./tiers"

const long = `File type = "ooTextFile"
Object class = "TextGrid"

xmin = 0
xmax = 2
tiers? <exists>
size = 2
item []:
    item [1]:
        class = "IntervalTier"
        name = "词"
        xmin = 0
        xmax = 2
        intervals: size = 2
        intervals [1]:
            xmin = 0
            xmax = 1
            text = "t͡ʃ ""here"""
        intervals [2]:
            xmin = 1
            xmax = 2
            text = "안녕"
    item [2]:
        class = "TextTier"
        name = "Events"
        xmin = 0
        xmax = 2
        points: size = 2
        points [1]:
            number = 3.2e-1
            mark = "نشاط!"
        points [2]:
            number = 1.25
            mark = "line 1
line 2"
`

describe("Praat TextGrid text files", () => {
  it("reads long files with text, timestamps, and both tier types", () => {
    expect(parseTextGrid(long)).toEqual({
      start: 0,
      end: 2,
      tiers: [
        {
          kind: "interval",
          name: "词",
          start: 0,
          end: 2,
          entries: [
            { start: 0, end: 1, label: 't͡ʃ "here"' },
            { start: 1, end: 2, label: "안녕" },
          ],
        },
        {
          kind: "point",
          name: "Events",
          start: 0,
          end: 2,
          entries: [
            { start: 0.32, end: 0.32, label: "نشاط!" },
            { start: 1.25, end: 1.25, label: "line 1\nline 2" },
          ],
        },
      ],
    })
  })

  it("reads annotated short files and optional prefixes", () => {
    const text = `"ooTextFile short"
"TextGrid"
-1 ! xmin. ignore numbers 4 and strings "TextTier" in comments
+.2E+1
<absent>
`
    expect(parseTextGrid(text)).toEqual({ start: -1, end: 2, tiers: [] })
  })

  it("writes a short file with doubled quotes and round-trips Unicode and newlines", () => {
    const grid = parseTextGrid(long)
    const short = formatTextGrid(grid)
    expect(short).toContain('"t͡ʃ ""here"""')
    expect(short).toContain('"line 1\nline 2"')
    expect(parseTextGrid(short)).toEqual(grid)
    expect(parseTextGrid(formatTextGrid(example))).toEqual(example)
    const blank: TextGrid = { start: 0, end: 0, tiers: [] }
    expect(parseTextGrid(formatTextGrid(blank))).toEqual(blank)
  })

  it("decodes UTF-8 and both byte orders of BOM-marked UTF-16", () => {
    const short = formatTextGrid(parseTextGrid(long))
    const expected = parseTextGrid(long)
    const utf8 = new Uint8Array(new TextEncoder().encode(short))
    expect(decodeTextGrid(utf8.buffer)).toEqual(expected)
    for (const little of [true, false]) {
      const buffer = new ArrayBuffer((short.length + 1) * 2)
      const view = new DataView(buffer)
      view.setUint16(0, 0xfeff, little)
      for (let index = 0; index < short.length; index += 1) {
        view.setUint16((index + 1) * 2, short.charCodeAt(index), little)
      }
      expect(decodeTextGrid(buffer)).toEqual(expected)
    }
  })

  it.each([
    "",
    long.replace('"ooTextFile"', '"Binary"'),
    long.replace('"TextGrid"', '"Pitch"'),
    long.replace("xmax = 2", "xmax = -1"),
    long.replace("xmax = 2", "xmax = 1e400"),
    long.replace("xmax = 2", 'xmax = "two"'),
    long.replace("<exists>", "0"),
    long.replace("size = 2", "size = 1.5"),
    long.replace("size = 2", "size = -1"),
    long.replace("size = 2", "size = 1000"),
    long.replace('class = "IntervalTier"', 'class = "A tier"'),
    long.replace('name = "词"', "name = 5"),
    long.replace("xmin = 1", "xmin = 1.1"),
    long.replace("xmin = 1", "xmin = 2"),
    long.replace("number = 1.25", "number = 0.32"),
    long + "5\n",
  ])("rejects malformed headers, domains, tiers and entries (%#)", (source) => {
    expect(() => parseTextGrid(source)).toThrow("Invalid TextGrid")
  })
})
