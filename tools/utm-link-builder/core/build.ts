export const primaryFields = ["source", "medium", "campaign"] as const
export const extraFields = ["id", "platform", "term", "content"] as const
const fields = [...primaryFields, ...extraFields] as const
export type Field = (typeof fields)[number]
export type Campaign = Record<Field, string>

export const parameterNames: Record<Field, string> = {
  source: "utm_source",
  medium: "utm_medium",
  campaign: "utm_campaign",
  id: "utm_id",
  platform: "utm_source_platform",
  term: "utm_term",
  content: "utm_content",
}
export const emptyCampaign: Campaign = {
  source: "",
  medium: "",
  campaign: "",
  id: "",
  platform: "",
  term: "",
  content: "",
}

type Result =
  | { status: "ok"; url: string }
  | { status: "empty" | "badUrl" | "missingTags" }

export function buildCampaignUrl(
  destination: string,
  campaign: Campaign
): Result {
  const text = destination.trim()
  if (!text) return { status: "empty" }
  if (!/^https?:\/\/[^/?#\\\s]+/i.test(text)) return { status: "badUrl" }

  let url: URL
  try {
    url = new URL(text)
  } catch {
    return { status: "badUrl" }
  }

  const changes = new URLSearchParams()
  for (const field of fields) {
    const value = campaign[field].trim()
    if (value) changes.set(parameterNames[field], value)
  }

  if (changes.size === 0) {
    const hasTags = fields.some((field) =>
      url.searchParams
        .getAll(parameterNames[field])
        .some((value) => value.trim() !== "")
    )
    return hasTags ? { status: "ok", url: url.href } : { status: "missingTags" }
  }

  // Serialize the supplied tags and retain the original encoding of other fields.
  const retained = url.search
    ? url.search
        .slice(1)
        .split("&")
        .filter((part) => {
          const name = new URLSearchParams(`?${part}`).keys().next().value
          return name === undefined || !changes.has(name)
        })
    : []
  url.search = `?${[...retained, changes.toString()].join("&")}`
  return { status: "ok", url: url.href }
}
