import { readGitHubMarkdown } from "@workspace/markdown/github-headings"

export type ProjectFile = Readonly<{
  path: string
  read: () => Promise<string>
}>

type LinkIssue = Readonly<{
  source: string
  target: string
  reason:
    | "missingTarget"
    | "missingAnchor"
    | "outsideFolder"
    | "invalidEncoding"
    | "unreadableFile"
}>

export type LinkReport = Readonly<{
  documents: number
  links: number
  issues: LinkIssue[]
}>

const markdownExtension = /\.(?:md|markdown|mdown)$/i
const urlScheme = /^[a-z][a-z\d.+-]*:/i

function resolveTarget(source: string, href: string) {
  const hash = href.indexOf("#")
  const address = hash === -1 ? href : href.slice(0, hash)
  const rawFragment = hash === -1 ? "" : href.slice(hash + 1)
  const queryStart = address.indexOf("?")
  const rawPath = queryStart === -1 ? address : address.slice(0, queryStart)
  const params = new URLSearchParams(
    queryStart === -1 ? "" : address.slice(queryStart + 1)
  )

  let path: string
  let fragment: string
  try {
    path = decodeURIComponent(rawPath)
    fragment = decodeURIComponent(rawFragment)
  } catch {
    return { reason: "invalidEncoding" } as const
  }

  const lineReference =
    params.get("plain") === "1" && /^L\d+(?:-L\d+)?$/.test(fragment)
  if (!path) return { path: source, fragment, directory: false, lineReference }

  const resolved = path.startsWith("/") ? [] : source.split("/").slice(0, -1)
  for (const segment of path.split("/")) {
    if (!segment || segment === ".") continue
    if (segment === "..") {
      if (!resolved.length) return { reason: "outsideFolder" } as const
      resolved.pop()
    } else {
      resolved.push(segment)
    }
  }
  return {
    path: resolved.join("/"),
    fragment,
    directory: path.endsWith("/"),
    lineReference,
  }
}

export async function checkLinks(
  files: readonly ProjectFile[],
  signal: AbortSignal
): Promise<LinkReport | undefined> {
  const paths = new Set(files.map((file) => file.path))
  const directories = new Set([""])
  for (const path of paths) {
    for (
      let slash = path.indexOf("/");
      slash !== -1;
      slash = path.indexOf("/", slash + 1)
    ) {
      directories.add(path.slice(0, slash))
    }
  }

  const documents = files.filter(({ path }) => markdownExtension.test(path))
  const markdown = new Map<string, ReturnType<typeof readGitHubMarkdown>>()
  const issues: LinkIssue[] = []

  for (const file of documents) {
    if (signal.aborted) return
    try {
      markdown.set(file.path, readGitHubMarkdown(await file.read()))
    } catch {
      issues.push({ source: file.path, target: "", reason: "unreadableFile" })
    }
  }
  if (signal.aborted) return

  let links = 0
  for (const [source, document] of markdown) {
    for (const href of document.links) {
      if (/^file:/i.test(href)) {
        links++
        issues.push({ source, target: href, reason: "outsideFolder" })
        continue
      }
      if (urlScheme.test(href) || href.startsWith("//")) continue

      links++
      const target = resolveTarget(source, href)
      if (target.reason) {
        issues.push({ source, target: href, reason: target.reason })
        continue
      }

      const isFile = !target.directory && paths.has(target.path)
      if (!isFile && !directories.has(target.path)) {
        issues.push({ source, target: href, reason: "missingTarget" })
      } else if (isFile && target.fragment && !target.lineReference) {
        const destination = markdown.get(target.path)
        if (destination && !destination.anchors.has(target.fragment)) {
          issues.push({ source, target: href, reason: "missingAnchor" })
        }
      }
    }
  }

  return { documents: documents.length, links, issues }
}
