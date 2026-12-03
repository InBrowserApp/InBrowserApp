import { readPo } from "./po"
import { readXliff } from "./xliff"
import type { Catalog, Finding, IssueType, Translation } from "./catalog"

const tagPattern =
  /<(\/?)([a-zA-Z][\w:.-]*)(?=[\s/>])(?:[^<>"']|"[^"]*"|'[^']*')*(\/?)>/g
const voidTags = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
])
const placeholderPattern =
  /%%|\{\{[A-Za-z_][\w.-]*\}\}|\{(?:\d+|[A-Za-z_][\w.-]*)\}|%(?:(\d+)\$|\([\w.-]+\))?[-+#0']*(\*(?:\d+\$)?|\d*)(?:\.(\*(?:\d+\$)?|\d*))?(hh|ll|[hljztL])?([diouxXeEfFgGaAcspn])/g

function collect(text: string, codes: string[]) {
  const tags = [...codes]
  for (const [full, closing, rawName] of text.matchAll(tagPattern)) {
    const name = rawName!.toLowerCase()
    const end =
      !closing && (full.endsWith("/>") || voidTags.has(name)) ? "/>" : ">"
    tags.push("<" + closing + name + end)
  }
  let position = 0
  const placeholders: { key: string; label: string }[] = []
  for (const [
    label,
    explicit,
    width,
    precision,
    length,
    conversion,
  ] of text.matchAll(placeholderPattern)) {
    if (label === "%%") continue
    let key = label
    if (conversion && !label.startsWith("%(")) {
      const argument = (modifier: string | undefined) =>
        modifier?.startsWith("*")
          ? modifier.slice(1, -1) || String(++position)
          : ""
      const widthArgument = argument(width)
      const precisionArgument = argument(precision)
      key = [
        explicit ?? String(++position),
        (length ?? "") + conversion,
        widthArgument,
        precisionArgument,
      ].join(":")
    }
    placeholders.push({ key, label })
  }
  return { placeholders, tags: tags.map((tag) => ({ key: tag, label: tag })) }
}

function difference(
  expected: { key: string; label: string }[],
  actual: { key: string; label: string }[]
) {
  const counts = new Map<string, number>()
  for (const { key } of actual) counts.set(key, (counts.get(key) ?? 0) + 1)
  const missing: string[] = []
  for (const { key, label } of expected) {
    const count = counts.get(key) ?? 0
    if (count === 0) missing.push(label)
    else counts.set(key, count - 1)
  }
  return missing
}

function inspect(entry: Translation, findings: Finding[]) {
  function add(type: IssueType, details: string[] = []) {
    findings.push({ entry, type, details })
  }

  if (entry.fuzzy) add("fuzzy")
  if (
    !entry.target.trim() ||
    (!(entry.targetText ?? entry.target).trim() && entry.sourceText?.trim())
  ) {
    if (entry.source.trim()) add("untranslated")
    return
  }
  if (entry.untranslated) add("untranslated")

  const source = collect(
    entry.sourceText ?? entry.source,
    entry.sourceCodes ?? []
  )
  const target = collect(
    entry.targetText ?? entry.target,
    entry.targetCodes ?? []
  )
  const differences = [
    [
      "missingPlaceholder",
      difference(source.placeholders, target.placeholders),
    ],
    ["extraPlaceholder", difference(target.placeholders, source.placeholders)],
    ["missingTag", difference(source.tags, target.tags)],
    ["extraTag", difference(target.tags, source.tags)],
  ] as const
  for (const [type, details] of differences) {
    if (details.length) add(type, details)
  }
}

export function checkCatalog(text: string, format: "xliff" | "po"): Catalog {
  const entries = format === "xliff" ? readXliff(text) : readPo(text)
  const findings: Finding[] = []
  for (const entry of entries) inspect(entry, findings)
  return { checked: entries.length, findings }
}
