import { describe, expect, it } from "vitest"

import { cleanLinks } from "./clean"

describe("cleanLinks", () => {
  it("removes repeated campaign keys and preserves exact remaining URL components", () => {
    const source =
      "HTTPS://Example.com:443/a%2fb?sort=one+two&%55TM_source=newsletter&sort=%7e&flag&fbclid=A&fbclid=B#Section?gclid=keep"
    expect(cleanLinks(source)).toEqual({
      text: "HTTPS://Example.com:443/a%2fb?sort=one+two&sort=%7e&flag#Section?gclid=keep",
      validCount: 1,
      signedCount: 0,
      otherCount: 0,
      removedCount: 3,
      removedNames: ["utm_source", "fbclid"],
    })
  })

  it("only applies ambiguous share keys to matching hosts", () => {
    const source = [
      "https://youtu.be/video?t=20&si=remove",
      "https://www.youtube.com./watch?v=video&si=remove&list=work",
      "https://youtube.com.example/watch?si=keep",
      "https://youtube.com@evil.example/watch?si=keep",
      "https://open.spotify.com/track/sample?si=remove",
      "https://www.instagram.com/p/sample?img_index=3&igsh=remove",
      "https://m.bilibili.com/video/sample?vd_source=remove&p=2&spm_id_from=remove",
      "https://example.com/?si=keep&vd_source=keep&igsh=keep&ref=keep",
    ].join("\n")
    expect(cleanLinks(source)).toEqual({
      text: [
        "https://youtu.be/video?t=20",
        "https://www.youtube.com./watch?v=video&list=work",
        "https://youtube.com.example/watch?si=keep",
        "https://youtube.com@evil.example/watch?si=keep",
        "https://open.spotify.com/track/sample",
        "https://www.instagram.com/p/sample?img_index=3",
        "https://m.bilibili.com/video/sample?p=2",
        "https://example.com/?si=keep&vd_source=keep&igsh=keep&ref=keep",
      ].join("\n"),
      validCount: 8,
      signedCount: 0,
      otherCount: 0,
      removedCount: 6,
      removedNames: ["si", "igsh", "vd_source", "spm_id_from"],
    })
  })

  it("preserves signed URLs, invalid lines, and mixed line endings", () => {
    const signed =
      "  https://example.com/doc?%58-Amz-Signature=sample&utm_source=keep#top "
    const unknown =
      " example.com/?gclid=keep\nftp://example.com/?gclid=keep\r\nhttps://[bad]/?utm_source=keep"
    const source =
      signed + "\r\n \r\n" + unknown + "\rhttps://example.com/?gclid=drop"
    expect(cleanLinks(source)).toEqual({
      text: signed + "\r\n \r\n" + unknown + "\rhttps://example.com/",
      validCount: 2,
      signedCount: 1,
      otherCount: 3,
      removedCount: 1,
      removedNames: ["gclid"],
    })
  })

  it.each(["sig", "signature", "hmac", "x-goog-signature", "X-Oss-Signature"])(
    "keeps a URL with the signature field %s",
    (key) => {
      const source = `https://example.com/?utm_source=keep&${key}=sample`
      expect(cleanLinks(source)).toMatchObject({
        text: source,
        signedCount: 1,
        removedCount: 0,
      })
    }
  )

  it("leaves unknown names, invalid percent encoding, and fragment query text alone", () => {
    const source =
      "https://example.com/?%zz=raw&utm+source=raw&keep&utm_campaign=drop#?utm_source=fragment"
    expect(cleanLinks(source)).toMatchObject({
      text: "https://example.com/?%zz=raw&utm+source=raw&keep#?utm_source=fragment",
      removedNames: ["utm_campaign"],
    })
    const fragment = "https://example.com/path#?utm_source=no"
    expect(cleanLinks(fragment)).toMatchObject({
      text: fragment,
      validCount: 1,
      removedCount: 0,
    })
  })

  it("drops the question mark when only tracking parameters and separators remain", () => {
    expect(
      cleanLinks(" https://example.com/?&gclid=drop&&utm_source=drop&#anchor ")
    ).toMatchObject({
      text: "https://example.com/#anchor",
      removedCount: 2,
    })
    expect(cleanLinks("https://example.com/?")).toMatchObject({
      text: "https://example.com/?",
      removedCount: 0,
    })
  })

  it("preserves ambiguous semicolon fields and protects signatures after semicolons", () => {
    const signed = "https://example.com/?utm_source=x;%73ig=sample&gclid=keep"
    const source = [
      "https://example.com/search?utm_source=x;q=keep&gclid=drop",
      "https://example.com/?utm_source=x%3Bq%3Dstill-tracking&q=keep",
      signed,
      "  https://example.com/?q=unchanged  ",
    ].join("\n")
    expect(cleanLinks(source)).toMatchObject({
      text: [
        "https://example.com/search?utm_source=x;q=keep",
        "https://example.com/?q=keep",
        signed,
        "  https://example.com/?q=unchanged  ",
      ].join("\n"),
      removedCount: 2,
      removedNames: ["gclid", "utm_source"],
      signedCount: 1,
    })
  })

  it("only accepts explicit HTTP(S) links and keeps invalid input intact", () => {
    const source = [
      "javascript:alert(1)",
      "//example.com/?gclid=keep",
      "https:///example.com/?gclid=keep",
      "https://example.com/?q=spaces inside&gclid=keep",
      "http://example.com/\\some?gclid=keep",
    ].join("\n")
    expect(cleanLinks(source)).toMatchObject({
      text: source,
      otherCount: 5,
      validCount: 0,
    })
    expect(cleanLinks("")).toEqual({
      text: "",
      validCount: 0,
      signedCount: 0,
      otherCount: 0,
      removedCount: 0,
      removedNames: [],
    })
  })
})
