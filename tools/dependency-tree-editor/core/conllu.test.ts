import { describe, expect, it } from "vitest"

import {
  checkTree,
  example,
  formatConllu,
  fromTokens,
  getWords,
  parseConllu,
  setWord,
} from "./conllu"
import { layoutTree } from "./layout"

const annotated = [
  "# text = I can't go.",
  "1\tI\tI\tPRON\t_\t_\t4\tnsubj\t_\t_",
  "2-3\tcan't\t_\t_\t_\t_\t_\t_\t_\t_",
  "2\tca\tcan\tAUX\t_\t_\t4\taux\t_\t_",
  "3\tn't\tnot\tPART\t_\t_\t4\tadvmod\t_\t_",
  "4\tgo\tgo\tVERB\t_\t_\t0\troot\t_\tSpaceAfter=No",
  "4.1\tgo\tgo\tVERB\t_\t_\t_\t_\t4:conj\t_",
].join("\n")

describe("CoNLL-U sentences", () => {
  it("keeps comments, multiword tokens, empty nodes, and untouched fields", () => {
    const result = parseConllu(
      `\ufeff${annotated.replaceAll("\n", "\r\n")}\r\n\r\n`
    )
    expect(result).toHaveProperty("sentence")
    if (!("sentence" in result)) throw new Error(result.error)
    expect(getWords(result.sentence).map((word) => word.form)).toEqual([
      "I",
      "ca",
      "n't",
      "go",
    ])
    const edited = setWord(result.sentence, 3, 4, "advmod:neg")
    expect(formatConllu(edited)).toBe(
      `${annotated.replace("\tadvmod\t", "\tadvmod:neg\t")}\n\n`
    )
    const partial = setWord(edited, 3, null, "")
    expect(getWords(partial)[2]).toEqual({
      id: 3,
      form: "n't",
      head: null,
      relation: "",
    })
  })

  it.each([
    ["# nothing\n\n", "empty"],
    ["1\tjust a word", "badFormat"],
    ["1\tword\t\t_\t_\t_\t0\troot\t_\t_", "badFormat"],
    ["2\tword\t_\t_\t_\t_\t0\troot\t_\t_", "badFormat"],
    ["1\tword\t_\t_\t_\t_\t0x0\troot\t_\t_", "badFormat"],
    ["invalid\tword\t_\t_\t_\t_\t0\troot\t_\t_", "badFormat"],
    [`${annotated}\n# misplaced`, "badFormat"],
    [`${annotated}\n\n${annotated}`, "multiple"],
  ])("validates the imported structure", (source, error) => {
    expect(parseConllu(source)).toEqual({ error })
  })

  it("starts with unassigned tokens and preserves Unicode on export", () => {
    expect(fromTokens(" \n ").rows).toEqual([])
    const sentence = fromTokens(" cafe\u0301\t猫  . ")
    expect(getWords(sentence).map(({ form, head }) => [form, head])).toEqual([
      ["cafe\u0301", null],
      ["猫", null],
      [".", null],
    ])
    expect(formatConllu(sentence)).toContain("1\tcafé\t")
  })
})

describe("basic tree validation", () => {
  it("accepts one root with paths to it", () => {
    expect(checkTree(getWords(example))).toBeNull()
    expect(checkTree(getWords(setWord(example, 1, 2, "nsubj:pass")))).toBeNull()
  })

  it.each([
    [setWord(example, 1, 1, "nsubj"), "head"],
    [setWord(example, 1, 9, "nsubj"), "head"],
    [setWord(example, 1, 0, "root"), "root"],
    [setWord(example, 2, 0, "dep"), "root"],
    [setWord(example, 1, 2, "root"), "root"],
    [setWord(example, 2, 1, "dep"), "cycle"],
    [setWord(example, 1, null, "nsubj"), "incomplete"],
    [setWord(example, 1, 2, ""), "incomplete"],
    [setWord(example, 1, 2, "two words"), "relation"],
    [setWord(example, 1, 2, "Nsubj"), "relation"],
    [setWord(example, 1, 2, "nsubj:"), "relation"],
    [setWord(example, 1, 2, "nsubj:pass:extra"), "relation"],
  ])(
    "reports the next correction when the tree is unfinished",
    (sentence, error) => {
      expect(checkTree(getWords(sentence))).toBe(error)
    }
  )

  it("has no root for an empty sentence", () => {
    expect(checkTree([])).toBe("root")
  })
})

describe("dependency arcs", () => {
  it("preserves token order and stacks overlapping spans", () => {
    const diagram = layoutTree(getWords(example))
    expect(diagram.nodes.map(({ form }) => form)).toEqual([
      "She",
      "reads",
      "books",
      ".",
    ])
    expect(diagram.arcs).toHaveLength(3)
    expect(diagram.arcs.find(({ label }) => label === "punct")?.lane).toBe(1)
    const subject = diagram.arcs.find(({ label }) => label === "nsubj")!
    expect(subject.from).toBeGreaterThan(subject.to)
  })

  it("leaves space for measured glyphs and hides invalid links", () => {
    const diagram = layoutTree(
      [
        { id: 1, form: "﷽", head: 1, relation: "dep" },
        { id: 2, form: "b", head: 1, relation: "dep" },
        { id: 3, form: "c", head: 99, relation: "dep" },
        { id: 4, form: "d", head: null, relation: "" },
      ],
      (label) => (label.startsWith("﷽") ? 150 : 5)
    )
    expect(diagram.width).toBeGreaterThan(300)
    expect(diagram.arcs.map(({ id }) => id)).toEqual([2])
  })

  it("puts overlapping arc labels on different lanes", () => {
    const relation = "dependency".repeat(3)
    const diagram = layoutTree([
      { id: 1, form: "a", head: 2, relation },
      { id: 2, form: "b", head: 0, relation: "root" },
      { id: 3, form: "c", head: 2, relation },
    ])
    expect(diagram.arcs.map(({ lane }) => lane)).toEqual([0, 1])
  })

  it("expands the SVG bounds when an arc label extends past its parent", () => {
    const relation = "dependency".repeat(3)
    const diagram = layoutTree([
      { id: 1, form: "a", head: 0, relation: "root" },
      { id: 2, form: "b", head: 1, relation },
    ])
    const { from, to } = diagram.arcs[0]!
    const labelLeft = (from + to) / 2 - (relation.length * 9) / 2
    expect(labelLeft).toBeLessThan(0)
    expect(diagram.minX).toBeLessThan(labelLeft)
  })
})
