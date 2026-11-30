import type { GitHubHeading } from "@workspace/markdown/github-headings"

export function formatToc(
  headings: readonly GitHubHeading[],
  minimumLevel: number,
  maximumLevel: number
) {
  const parents: number[] = []
  const items: string[] = []

  for (const { level, text, anchor } of headings) {
    if (level < minimumLevel || level > maximumLevel) continue

    while (parents.length && parents.at(-1)! >= level) parents.pop()
    const label = text.replace(/[\\`*_[\]<>~&]/g, "\\$&")
    items.push(`${"  ".repeat(parents.length)}- [${label}](#${anchor})`)
    parents.push(level)
  }

  return items.join("\n")
}
