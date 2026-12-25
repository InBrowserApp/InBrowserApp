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
    if (
      !url.hostname.includes(".") ||
      url.hostname.split(".").includes("") ||
      url.username ||
      url.password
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
  const tel = /^\+?\d+$/.test(digits) ? "tel:" + digits : undefined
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
