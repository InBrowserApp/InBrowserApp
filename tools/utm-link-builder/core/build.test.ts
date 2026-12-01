import { describe, expect, it } from "vitest"

import { buildCampaignUrl, emptyCampaign } from "./build"

describe("buildCampaignUrl", () => {
  it("distinguishes empty and unusable destination URLs", () => {
    expect(buildCampaignUrl("  ", emptyCampaign)).toEqual({ status: "empty" })
    for (const url of [
      "example.com",
      "ftp://example.com",
      "https:///x",
      "https://[x]",
    ]) {
      expect(buildCampaignUrl(url, emptyCampaign)).toEqual({ status: "badUrl" })
    }
  })

  it("requires a usable existing or new tag", () => {
    expect(
      buildCampaignUrl("https://example.com/?utm_medium=+&q=1", {
        ...emptyCampaign,
        medium: "  ",
      })
    ).toEqual({ status: "missingTags" })
    const url = "https://example.com/?utm_source=&utm_source=News+Letter&q=%2f#"
    expect(buildCampaignUrl(url, emptyCampaign)).toEqual({ status: "ok", url })
  })

  it("encodes supplied values, preserves their case, and adds the query before the fragment", () => {
    expect(
      buildCampaignUrl(" HTTPS://example.com/sale#tab?x ", {
        ...emptyCampaign,
        source: " Email + SMS ",
        medium: "Email",
        campaign: "夏 & Sun",
        id: "2026",
        platform: "Example",
        term: "shoes & boots",
        content: "Hero+CTA",
      })
    ).toEqual({
      status: "ok",
      url: "https://example.com/sale?utm_source=Email+%2B+SMS&utm_medium=Email&utm_campaign=%E5%A4%8F+%26+Sun&utm_id=2026&utm_source_platform=Example&utm_term=shoes+%26+boots&utm_content=Hero%2BCTA#tab?x",
    })
  })

  it("replaces every occurrence of edited tags while preserving untouched query fields", () => {
    expect(
      buildCampaignUrl(
        "https://example.com/?utm_source=old&utm%5fsource=older&q=a%20b&q=%2f+&&utm_medium=Email&flag#",
        { ...emptyCampaign, source: "News" }
      )
    ).toEqual({
      status: "ok",
      url: "https://example.com/?q=a%20b&q=%2f+&&utm_medium=Email&flag&utm_source=News#",
    })
  })

  it("distinguishes a literal question mark in a query field name", () => {
    expect(
      buildCampaignUrl("https://example.com/??utm_source=keep", {
        ...emptyCampaign,
        source: "new",
      })
    ).toEqual({
      status: "ok",
      url: "https://example.com/??utm_source=keep&utm_source=new",
    })
  })
})
