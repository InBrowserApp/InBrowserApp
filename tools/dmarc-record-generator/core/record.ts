export const POLICIES = ["none", "quarantine", "reject"] as const
type Policy = (typeof POLICIES)[number]
export type Settings = {
  domain: string
  policy: Policy
  reports: string
  subdomains: Policy | ""
  dkim: "r" | "s"
  spf: "r" | "s"
}

function normalizeDomain(input: string) {
  if (/[\s/\\@:#?%]/.test(input)) return null
  let domain: string
  try {
    domain = new URL(`https://${input}`).hostname.replace(/\.$/, "")
  } catch {
    return null
  }
  const labels = domain.split(".")
  if (
    domain.length > 253 ||
    labels.length < 2 ||
    /^\d+$/.test(labels.at(-1)!)
  ) {
    return null
  }
  return labels.every((label) =>
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)
  )
    ? domain
    : null
}

function reportUri(input: string) {
  const [local, domain, ...extra] = input
    .trim()
    .replace(/^mailto:/i, "")
    .split("@")
  if (
    !local ||
    !domain ||
    extra.length ||
    local.length > 64 ||
    !/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i.test(
      local
    )
  )
    return null

  const hostname = normalizeDomain(domain)
  if (!hostname) return null
  const mailbox = encodeURIComponent(local)
    .replace(/%2B/g, "+")
    .replace(
      /[!'*]/g,
      (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`
    )
  return `mailto:${mailbox}@${hostname}`
}

export function generateRecord(settings: Settings) {
  const domain = settings.domain.trim()
  const hostname = domain ? normalizeDomain(domain) : null
  const domainError = Boolean(domain && (!hostname || hostname.length > 246))
  const name = domainError ? "" : hostname ? `_dmarc.${hostname}` : "_dmarc"

  const input = settings.reports.trim()
  const reports = input ? input.split(",").map(reportUri) : []
  const reportsError = reports.includes(null)
  const tags = ["v=DMARC1", `p=${settings.policy}`]
  if (settings.subdomains) tags.push(`sp=${settings.subdomains}`)
  if (settings.dkim === "s") tags.push("adkim=s")
  if (settings.spf === "s") tags.push("aspf=s")
  if (reports.length) tags.push(`rua=${reports.join(",")}`)
  return {
    name,
    value: reportsError ? "" : tags.join("; "),
    domainError,
    reportsError,
  }
}
