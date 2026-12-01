import { describe, expect, test } from "vitest"
import { prepareIcon } from "./prepare"
import { nextSymbolId, previewSvg, spriteSvg, useSnippet } from "./sprite"

function readIcon(source: string, id = "home", name = "home.svg") {
  const result = prepareIcon(source, name, id)
  if ("error" in result) throw new Error(result.error)
  return result.icon
}

describe("SVG sprite generation", () => {
  test("builds unique and portable symbol IDs", () => {
    const used = new Set(["etoile-file", "etoile-file-2", "icon"])
    expect(nextSymbolId("Étoile File.SVG", used)).toBe("etoile-file-3")
    expect(nextSymbolId("24px-icon.svg", used)).toBe("icon-24px-icon")
    expect(nextSymbolId("圖示.svg", used)).toBe("icon-2")
    expect(nextSymbolId("Home.svg", used)).toBe("home")
  })

  test("creates symbols with the source viewport and a usable reference", () => {
    const one =
      readIcon(`<svg viewBox="-1,0,12,20" width="15" height="30" x="3" y="7"
      preserveAspectRatio="xMidYMid meet" fill="#2288ff"><path d="M0 0h10v20H0Z"/></svg>`)
    const two = readIcon(
      '<svg width="1in" height="48px"><circle cx="24" cy="12" r="5"/></svg>',
      "circle",
      "circle.svg"
    )
    expect(one).toMatchObject({
      id: "home",
      name: "home.svg",
      viewBox: "-1 0 12 20",
    })
    for (const attribute of [
      'preserveAspectRatio="xMidYMid meet"',
      'fill="#2288ff"',
      'id="home"',
      'viewBox="-1 0 12 20"',
    ]) {
      expect(one.symbol).toContain(attribute)
    }
    expect(one.symbol).not.toMatch(/<symbol[^>]* (width|height|x|y)=/)
    expect(two.viewBox).toBe("0 0 96 48")
    expect(previewSvg(one)).toMatch(
      /<svg[^>]*viewBox="0 0 12 20".*<use href="#home"\/>/su
    )
    expect(spriteSvg([one, two])).toContain(`  ${one.symbol}\n  ${two.symbol}`)
    expect(useSnippet(two.id)).toBe(
      '<svg width="24" height="24" aria-hidden="true">\n  <use href="sprite.svg#circle"></use>\n</svg>'
    )
  })

  test("keeps gradients and masks within each symbol, with namespace and text references", () => {
    const source = `<s:svg xmlns:s="http://www.w3.org/2000/svg" xmlns:hrefs="http://www.w3.org/1999/xlink"
      xmlns:e="urn:editor" e:custom="skip" viewBox="0 0 40 40" id="outer" aria-labelledby="name absent">
      <s:title id="name" xml:lang="en">Home</s:title>
      <s:defs><s:linearGradient id="paint"><s:stop stop-color="red"/></s:linearGradient>
      <s:mask id="mask"><s:path fill="white" d="M0 0h5v5H0Z"/></s:mask>
      <s:g id="shape"><s:path fill="url( '#paint' )" mask="URL(#mask)" d="M0 0h5v5H0Z"/></s:g></s:defs>
      <s:use hrefs:href="#shape"/>
      <s:a href="#outer"><s:path fill="url(#unknown)" d="M0 0h5v5H0Z"/></s:a>
      <s:use href="#outside"/>
      <s:animate begin="shape.click; missing.end; 1s" end="shape.end"/>
      <e:bookkeeping><s:path/></e:bookkeeping>
    </s:svg>`
    const home = readIcon(source)
    const star = readIcon(source, "star")

    expect(home.symbol).toContain('aria-labelledby="_home__2 absent"')
    expect(home.symbol).toContain('xml:lang="en"')
    expect(home.symbol).toContain('fill="url(#_home__3)"')
    expect(home.symbol).toContain('mask="url(#_home__4)"')
    expect(home.symbol).toContain('xlink:href="#_home__5"')
    expect(home.symbol).toContain('href="#home"')
    expect(home.symbol).toContain('href="#outside"')
    expect(home.symbol).toContain('begin="_home__5.click; missing.end; 1s"')
    expect(home.symbol).toContain('end="_home__5.end"')
    expect(home.symbol).toContain('fill="url(#unknown)"')
    expect(home.symbol).not.toMatch(/urn:editor|bookkeeping|e:custom/)
    expect(star.symbol).toContain('fill="url(#_star__3)"')
    expect(star.symbol).not.toContain("_home__")
  })

  test("puts repeated static selectors on their own icon elements and removes active content", () => {
    const icon =
      readIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12"
      onload="invalid()">
      <metadata>editor notes</metadata><foreignObject><div xmlns="http://www.w3.org/1999/xhtml">embedded page</div></foreignObject>
      <script>alert(1)</script>
      <style>.tone { fill:#ff0000; }<title>ignored</title></style>
      <circle class="tone" r="3"/><rect class="tone" width="2" height="2"/>
    </svg>`)
    expect(icon.symbol.match(/style="fill:#ff0000"/g)).toHaveLength(2)
    expect(icon.symbol).not.toMatch(
      /onload|metadata|embedded page|<script|<style/
    )
  })

  test("preserves fragment encodings, CSS escapes, and styled reference targets", () => {
    const icon = readIcon(String.raw`<svg viewBox="0 0 24 24">
      <style type="text/plain">not a stylesheet</style>
      <style media="all"><![CDATA[#café, .unused {fill:navy} #color:not(.other){fill:not-a-color}]]></style>
      <defs>
        <path id="café" d="M0 0h24v24H0Z"/>
        <clipPath id="a:b"><rect width="10" height="10"/></clipPath>
      </defs>
      <use href="#caf%C3%A9" clip-path="url(#a\:b)"/>
      <use href="#unknown%xx"/>
      <rect id="color" width="1" height="1" fill="red" filter="url(https://example.test/icons.svg#filter)"/>
    </svg>`)
    expect(icon.symbol).toContain('id="_home__1"')
    expect(icon.symbol).toContain('href="#_home__1"')
    expect(icon.symbol).toContain('clip-path="url(#_home__2)"')
    expect(icon.symbol).toContain('href="#unknown%xx"')
    expect(icon.symbol).toContain('fill="red"')
    expect(icon.symbol).toContain(
      'filter="url(https://example.test/icons.svg#filter)"'
    )
    expect(icon.symbol).toContain('style="fill:navy"')
    expect(icon.symbol).toContain('style="fill:not-a-color"')
    expect(icon.symbol).not.toContain("<style")
  })

  test("preserves spacing and XML entities in prefixed SVG text", () => {
    const icon = readIcon(`<?xml version="1.0"?>
      <s:svg xmlns:s="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
        <s:text xml:space="preserve" data-value="&quot;&lt;&gt;&#10;&#13;&#9;">   A &amp; B </s:text>
      </s:svg>`)
    expect(icon.symbol).toContain(">   A &amp; B </text>")
    expect(icon.symbol).toContain('data-value="&quot;&lt;&gt;')
    expect(previewSvg(icon)).toContain('viewBox="0 0 960 960"')
  })

  test("rejects malformed and non-SVG inputs with a clear error", () => {
    for (const source of [
      "",
      "<html/>",
      "<svg xmlns='urn:wrong'/>",
      "<svg><x></svg>",
      "<svg/><svg/>",
    ]) {
      expect(prepareIcon(source, "bad.svg", "bad")).toEqual({
        error: "invalidSvg",
      })
    }
  })

  test("reports invalid size, duplicate IDs, and an unsupported dynamic stylesheet", () => {
    for (const source of [
      "<svg/>",
      '<svg width="2em" height="24"/>',
      '<svg viewBox="0 0 0 12"/>',
      '<svg viewBox="0 x 24 12"/>',
      '<svg viewBox="0 0 2e999 5"/>',
      '<svg width="24" height="-2"/>',
      '<svg width="0" height="3"/>',
      '<svg width="24"/>',
    ]) {
      expect(prepareIcon(source, "bad.svg", "bad")).toEqual({
        error: "invalidSize",
      })
    }
    expect(
      prepareIcon(
        '<svg viewBox="0 0 1 1"><g id="a"/><path id="a"/></svg>',
        "bad.svg",
        "bad"
      )
    ).toEqual({ error: "duplicateId" })
    for (const stylesheet of [
      "<style>@media (prefers-color-scheme:dark){circle{fill:white}}</style>",
      '<style media="print">.a{fill:red}</style>',
      "<style>circle:hover{fill:red}</style>",
      "<style>circle::after{fill:red}</style>",
      "<style>circle{&amp; .a{fill:red}}</style>",
      "<style>[invalid{fill:red}</style>",
    ]) {
      expect(
        prepareIcon(
          `<svg viewBox="0 0 1 1">${stylesheet}<circle r="1"/></svg>`,
          "bad.svg",
          "bad"
        )
      ).toEqual({ error: "unsupportedStyle" })
    }
  })
})
