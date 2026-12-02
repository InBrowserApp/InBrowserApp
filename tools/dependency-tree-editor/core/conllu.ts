type Row = [
  id: string,
  form: string,
  lemma: string,
  upos: string,
  xpos: string,
  feats: string,
  head: string,
  relation: string,
  deps: string,
  misc: string,
]

export type Sentence = { comments: string[]; rows: Row[] }

export type Word = {
  id: number
  form: string
  head: number | null
  relation: string
}

type ImportResult = { sentence: Sentence } | { error: ImportError }

export type ImportError = "empty" | "badFormat" | "multiple"

const wordId = /^[1-9]\d*$/u
const extraId = /^(?:[1-9]\d*-[1-9]\d*|(?:0|[1-9]\d*)\.[1-9]\d*)$/u
const headId = /^(?:_|0|[1-9]\d*)$/u
const basicRelation = /^[a-z]+(?::[a-z]+)?$/u

export const example: Sentence = {
  comments: ["# text = She reads books."],
  rows: [
    ["1", "She", "she", "PRON", "_", "_", "2", "nsubj", "_", "_"],
    ["2", "reads", "read", "VERB", "_", "_", "0", "root", "_", "_"],
    ["3", "books", "book", "NOUN", "_", "_", "2", "obj", "_", "SpaceAfter=No"],
    ["4", ".", ".", "PUNCT", "_", "_", "2", "punct", "_", "_"],
  ],
}

export function fromTokens(value: string): Sentence {
  const forms = value.match(/\S+/gu) ?? []
  return {
    comments: [],
    rows: forms.map((form, index) => [
      String(index + 1),
      form,
      "_",
      "_",
      "_",
      "_",
      "_",
      "_",
      "_",
      "_",
    ]),
  }
}

export function parseConllu(value: string): ImportResult {
  const sentence: Sentence = { comments: [], rows: [] }
  let words = 0
  let ended = false
  for (const line of value.replace(/^\ufeff/u, "").split(/\r?\n/u)) {
    if (!line.trim()) {
      if (sentence.rows.length) ended = true
      continue
    }
    if (ended) return { error: "multiple" }
    if (line.startsWith("#")) {
      if (sentence.rows.length) return { error: "badFormat" }
      sentence.comments.push(line)
      continue
    }
    const fields = line.split("\t")
    if (fields.length !== 10 || fields.some((field) => field === "")) {
      return { error: "badFormat" }
    }
    const row = fields as Row
    if (wordId.test(row[0])) {
      words += 1
      if (Number(row[0]) !== words || !headId.test(row[6])) {
        return { error: "badFormat" }
      }
    } else if (!extraId.test(row[0])) {
      return { error: "badFormat" }
    }
    sentence.rows.push(row)
  }
  return words ? { sentence } : { error: "empty" }
}

export function getWords(sentence: Sentence): Word[] {
  return sentence.rows
    .filter((row) => wordId.test(row[0]))
    .map((row) => ({
      id: Number(row[0]),
      form: row[1],
      head: row[6] === "_" ? null : Number(row[6]),
      relation: row[7] === "_" ? "" : row[7],
    }))
}

export function setWord(
  sentence: Sentence,
  id: number,
  head: number | null,
  relation: string
): Sentence {
  return {
    ...sentence,
    rows: sentence.rows.map((row) => {
      if (row[0] !== String(id)) return row
      const next: Row = [...row]
      next[6] = head === null ? "_" : String(head)
      next[7] = relation || "_"
      return next
    }),
  }
}

export function formatConllu(sentence: Sentence) {
  return [...sentence.comments, ...sentence.rows.map((row) => row.join("\t"))]
    .join("\n")
    .concat("\n\n")
    .normalize("NFC")
}

export function checkTree(words: readonly Word[]) {
  const byId = new Map(words.map((word) => [word.id, word]))
  if (
    words.some(
      ({ head, id }) =>
        head !== null && (head === id || (head !== 0 && !byId.has(head)))
    )
  ) {
    return "head"
  }
  const visited = new Set<number>()
  for (const word of words) {
    const chain = new Set<number>()
    let step: Word | undefined = word
    while (step && !visited.has(step.id)) {
      if (chain.has(step.id)) return "cycle"
      chain.add(step.id)
      step = byId.get(step.head ?? 0)
    }
    for (const id of chain) visited.add(id)
  }
  const roots = words.filter((word) => word.head === 0)
  if (
    roots.length > 1 ||
    words.some(
      ({ head, relation }) => relation && (head === 0) !== (relation === "root")
    )
  ) {
    return "root"
  }
  if (words.some(({ relation }) => relation && !basicRelation.test(relation)))
    return "relation"
  if (words.some(({ head, relation }) => head === null || !relation))
    return "incomplete"
  return roots.length === 1 ? null : "root"
}
