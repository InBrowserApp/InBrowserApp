import { validateEmail } from "@workspace/email/address"

export const empty = {
  name: "",
  role: "",
  company: "",
  email: "",
  phone: "",
  web: "",
}
export type Details = typeof empty

function website(value: string) {
  if (!value || /[\s\\\p{Cc}<>"]|^\//u.test(value)) return
  try {
    const url = new URL(
      /^https?:\/\//i.test(value) ? value : "https://" + value
    )
    const host = url.hostname
    if (
      url.username ||
      url.password ||
      !host.includes(".") ||
      host.length > 253
    )
      return
    // URL converts short or decimal numbers into unrelated dotted IPv4 addresses.
    if (/^[\d.]+$/.test(host)) {
      const entered = value.replace(/^https?:\/\//i, "").split(/[:/?#]/, 1)[0]
      if (entered !== host) return
    }
    if (
      host
        .split(".")
        .some((label) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))
    )
      return
    return url.href
  } catch {
    return
  }
}

export function signature(details: Details) {
  const { name, role, company, email, phone, web } = details
  const address = validateEmail(email)
  const mail = address.isValid
    ? "mailto:" + encodeURIComponent(address.localPart) + "@" + address.domain
    : undefined
  const site = website(web)
  const digits = phone.replace(/[\s().-]/g, "")
  const tel =
    !/\(\s*0\s*\)/.test(phone) && /^\+?\d+$/.test(digits)
      ? "tel:" + digits
      : undefined
  const title = [role, company].filter(Boolean).join(" · ")
  const contacts = [
    { text: email, href: mail },
    { text: phone, href: tel },
    { text: web, href: site },
  ].filter((item) => item.text)
  return {
    title,
    contacts,
    errors: { email: !!email && !mail, web: !!web && !site },
    text: [name, title, email, phone, web].filter(Boolean).join("\n"),
  }
}
