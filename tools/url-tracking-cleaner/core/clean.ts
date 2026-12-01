const campaignKeys = new Set([
  "_ga",
  "_gl",
  "dclid",
  "fbclid",
  "gad_campaignid",
  "gad_source",
  "gbraid",
  "gclid",
  "li_fat_id",
  "mc_cid",
  "mc_eid",
  "msclkid",
  "srsltid",
  "ttclid",
  "twclid",
  "wbraid",
  "yclid",
])

const hostRules = [
  {
    domains: [
      "youtube.com",
      "youtu.be",
      "youtube-nocookie.com",
      "spotify.com",
      "spotify.link",
    ],
    keys: ["si"],
  },
  { domains: ["instagram.com"], keys: ["igsh", "igshid", "igsi"] },
  {
    domains: ["bilibili.com"],
    keys: ["spm_id_from", "vd_source", "share_session_id"],
  },
]

const signatureKeys = new Set([
  "hmac",
  "sig",
  "signature",
  "x-amz-signature",
  "x-goog-signature",
  "x-oss-signature",
])

function hostname(value: string) {
  if (
    !/^https?:\/\/[^/?#\\\s]+/i.test(value) ||
    // oxlint-disable-next-line no-control-regex -- Reject characters URL parsing can silently normalize.
    /[\u0000-\u0020\u007f\\]/u.test(value)
  )
    return
  try {
    return new URL(value).hostname.replace(/\.$/, "")
  } catch {
    return
  }
}

function decodeName(raw: string) {
  const equals = raw.indexOf("=")
  const name = equals === -1 ? raw : raw.slice(0, equals)
  try {
    return decodeURIComponent(name.replace(/\+/g, " ")).toLowerCase()
  } catch {
    return ""
  }
}

function isTracker(name: string, host: string) {
  if (/^utm_[a-z0-9_]+$/.test(name) || campaignKeys.has(name)) return true
  return hostRules.some(
    ({ domains, keys }) =>
      keys.includes(name) &&
      domains.some((domain) => host === domain || host.endsWith(`.${domain}`))
  )
}

function cleanAddress(value: string, host: string) {
  const hash = value.indexOf("#")
  const base = hash === -1 ? value : value.slice(0, hash)
  const question = base.indexOf("?")
  const removed: string[] = []
  if (question === -1) return { value, removed, signed: false }

  const rawQuery = base.slice(question + 1)
  if (
    rawQuery.split(/[&;]/).some((part) => signatureKeys.has(decodeName(part)))
  ) {
    return { value, removed, signed: true }
  }

  const kept: string[] = []
  for (const field of rawQuery.split("&")) {
    const name = decodeName(field)
    // Some servers also treat a literal semicolon as a field separator.
    if (!field.includes(";") && isTracker(name, host)) removed.push(name)
    else kept.push(field)
  }
  if (!removed.length) return { value, removed, signed: false }

  // The URL object is for validation only. Original escapes and field order matter.
  const query = kept.some(Boolean) ? `?${kept.join("&")}` : ""
  const fragment = hash === -1 ? "" : value.slice(hash)
  return {
    value: base.slice(0, question) + query + fragment,
    removed,
    signed: false,
  }
}

export function cleanLinks(source: string) {
  let validCount = 0
  let signedCount = 0
  let otherCount = 0
  let removedCount = 0
  const names = new Set<string>()

  const text = source.replace(/[^\r\n]+/g, (line) => {
    const value = line.trim()
    if (!value) return line
    const host = hostname(value)
    if (!host) {
      otherCount++
      return line
    }

    validCount++
    const result = cleanAddress(value, host)
    if (result.signed) {
      signedCount++
      return line
    }

    removedCount += result.removed.length
    for (const name of result.removed) names.add(name)
    return result.removed.length ? result.value : line
  })

  return {
    text,
    validCount,
    signedCount,
    otherCount,
    removedCount,
    removedNames: [...names],
  }
}
