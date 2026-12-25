import { expect, test } from "vitest"
import { extract } from "./links"

test("pairs text, alt and rel with destinations and keeps duplicates", () => {
  const source = `<!-- <a href="bad"> --><a href="../news?x=1&amp;y=2" rel="nofollow ugc">Read <!--hidden--><b>this</b><br> now<img src="test"></a>
 <a href="//cdn.example.org/img"><img alt="Photo"></a>
 <area href="#map" alt="Map"><area href="tel:123">
 <a href="mailto:hello@example.org" aria-label="Write"></a><a href="#map"></a>`
  expect(extract({ source, page: "https://example.org/docs/start" })).toEqual({
    links: [
      {
        destination: "https://example.org/news?x=1&y=2",
        label: "Read this now",
        rel: "nofollow ugc",
      },
      { destination: "https://cdn.example.org/img", label: "Photo", rel: "" },
      {
        destination: "https://example.org/docs/start#map",
        label: "Map",
        rel: "",
      },
      { destination: "tel:123", label: "", rel: "" },
      { destination: "mailto:hello@example.org", label: "Write", rel: "" },
      { destination: "https://example.org/docs/start#map", label: "", rel: "" },
    ],
  })
})
test("uses the first base with href and ignores invalid or unsupported bases", () => {
  const page = "https://example.org/start/"
  const anchor = '<a href="guide">Guide</a>'
  for (const [base, destination] of [
    ["", "https://example.org/start/guide"],
    ["../docs/", "https://example.org/docs/guide"],
    ["https://other.org/", "https://other.org/guide"],
    ["https://[", "https://example.org/start/guide"],
    ["file:///tmp/", "https://example.org/start/guide"],
  ]) {
    expect(
      extract({
        source: anchor + `<base><base href="${base}"><base href="/ignored/">`,
        page,
      })
    ).toEqual({ links: [{ destination, label: "Guide", rel: "" }] })
  }
})
test("skips scripts, templates, malformed targets and non-link resources", () => {
  const source = `<script><a href="/fake">Fake</a></script><template><a href="/hidden"></a></template><link href="/theme.css"><a name="x"></a><a href=""></a><a href="java&#x0a;script:void(0)"></a><a href="data:,no"></a><a href="http://["></a><a href=" ../a ">Hi<style>body{}</style></a>`
  expect(extract({ source, page: "" })).toEqual({
    links: [{ destination: "../a", label: "Hi", rel: "" }],
  })
})
test("bounds destination expansion from a repeated long base", () => {
  expect(
    extract({
      source: '<a href="a"></a>'.repeat(100),
      page: "https://example.org/" + "a".repeat(90000) + "/",
    })
  ).toEqual({ error: "error" })
})

test("only HTML elements supply links and the base address", () => {
  const source = `<svg><base href="https://other.example/"></base>
    <a href="vector">SVG</a>
    <foreignObject><a href="article">Read</a></foreignObject></svg>`
  expect(extract({ source, page: "https://example.org/" })).toEqual({
    links: [
      { destination: "https://example.org/article", label: "Read", rel: "" },
    ],
  })
})
