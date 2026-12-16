// Check both boundaries so an oversized or non-ASCII token cannot yield
// a shorter address by matching a suffix or prefix of it.
const candidate =
  /(?<![\p{L}\p{M}\p{N}._%+@!#$&*/=?^~'’-])(?:\*{1,3})?['’]?([A-Za-z0-9_%+-][A-Za-z0-9._%+'!#$&*/=?^~|-]{0,63})@([A-Za-z0-9.-]{1,256})(?![\p{L}\p{M}\p{N}._@-])/gu
const label = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/
const suffix = /^(?:[A-Za-z]{2,63}|[Xx][Nn]--[A-Za-z0-9-]+)$/

export function extractEmails(text: string) {
  const emails: string[] = []
  // A pipe inside an address is possible. Treat pipes as cell separators
  // on rows that start with one, as in a Markdown table.
  const source = text.replace(/^[ \t]*\|.*$/gm, (row) =>
    row.replaceAll("|", " ")
  )
  for (const match of source.matchAll(candidate)) {
    const local = match[1]!
    const domain = match[2]!.replace(/\.+$/, "")
    if (
      local.endsWith(".") ||
      local.includes("..") ||
      local.length + domain.length + 1 > 254
    )
      continue
    const labels = domain.split(".")
    if (
      labels.length > 1 &&
      labels.every((part) => label.test(part)) &&
      suffix.test(labels.at(-1)!)
    )
      emails.push(local + "@" + domain)
  }
  return emails
}

export function emailKey(address: string) {
  const at = address.indexOf("@")
  return address.slice(0, at) + address.slice(at).toLowerCase()
}
