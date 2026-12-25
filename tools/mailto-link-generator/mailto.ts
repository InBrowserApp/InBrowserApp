import { validateEmail } from "@workspace/email/address"

export const empty = {
  to: "",
  cc: "",
  bcc: "",
  subject: "",
  body: "",
  label: "",
}
type Draft = typeof empty
type Header = "to" | "cc" | "bcc" | "subject"

function encode(value: string) {
  // A paste can contain an unmatched surrogate. Encode it as a replacement character.
  return encodeURIComponent(value.replace(/\p{Cs}/gu, "�")).replaceAll(
    "'",
    "%27"
  )
}
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

export function build(draft: Draft, defaultLabel: string) {
  const errors: Partial<Record<Header, "addressError" | "headerError">> = {}
  function addresses(key: "to" | "cc" | "bcc") {
    const text = draft[key]
    if (/\p{Cc}/u.test(text)) {
      errors[key] = "headerError"
      return ""
    }
    if (!text.trim()) return ""
    const parts = []
    for (const address of text.split(/[,;]/)) {
      const { isValid, localPart, domain } = validateEmail(address)
      if (!isValid) {
        errors[key] = "addressError"
        return ""
      }
      parts.push(encode(localPart) + "@" + domain)
    }
    return parts.join(",")
  }
  const to = addresses("to"),
    cc = addresses("cc"),
    bcc = addresses("bcc")
  if (/\p{Cc}/u.test(draft.subject)) errors.subject = "headerError"
  if (Object.keys(errors).length) return { errors }
  const query = []
  if (cc) query.push("cc=" + cc)
  if (bcc) query.push("bcc=" + bcc)
  if (draft.subject.trim()) query.push("subject=" + encode(draft.subject))
  if (draft.body.trim())
    query.push("body=" + encode(draft.body.replace(/\r\n?|\n/g, "\r\n")))
  if (!to && !query.length) return { errors }
  const link = "mailto:" + to + (query.length ? "?" + query.join("&") : "")
  const label = draft.label.trim() || defaultLabel
  const html = `<a href="${escapeHtml(link)}">${escapeHtml(label)}</a>`
  return { errors, link, html }
}
