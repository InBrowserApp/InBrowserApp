import { parse } from "tldts"

export function extractDomains(input: string, keepSubdomains: boolean) {
  const results: string[] = []
  for (const line of input.split(/\r\n?|\n/)) {
    const text = line.trim()
    if (!text || /[\s\\\p{Cc}]/u.test(text)) continue
    const address = text.replace(/^(?:https?:)?\/\//i, "")
    // Reject relative paths and bare email addresses before URL can
    // reinterpret them as hosts or usernames.
    if (address.startsWith("/") || (address === text && /^[^/?#]*@/.test(text)))
      continue
    const url = "https://" + address
    if (!URL.canParse(url)) continue
    const host = new URL(url).hostname.replace(/\.$/, "")
    if (
      host.length > 253 ||
      host.startsWith(".") ||
      host.endsWith(".") ||
      host.includes("_")
    )
      continue
    const { domain, isIcann, isPrivate } = parse(host, {
      allowPrivateDomains: true,
    })
    if (domain && (isIcann || isPrivate))
      results.push(keepSubdomains ? host : domain)
  }
  return results
}
