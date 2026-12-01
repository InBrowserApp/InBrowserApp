import { describe, expect, test } from "vitest"

import { isComponentName, nameFromFilename } from "./component-name"
import { formatComponent, parseSvg } from "./svg-to-react"

function readSvg(source: string) {
  const result = parseSvg(source)
  if (result.state !== "ready") throw new Error(result.state)
  return result
}

describe("SVG to React", () => {
  test("converts SVG props, preserves IDs and encodes strings without JavaScript interpretation", () => {
    const { root, preview } = readSvg(`<?xml version="1.0"?>
      <s:svg xmlns:s="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        class="my-icon" aria-label="A &amp; B" aria-valuenow=".5" data-key="007" tabindex="-1">
        <s:defs><s:linearGradient id="002"><s:stop offset=".5" stop-color="red"/></s:linearGradient></s:defs>
        <s:path fill-rule="evenodd" stroke-width="2" stroke-linejoin="round" fill="url(#002)"
          d="M 0 0 H 24 V 24 H 0Z" data-value="&quot;&lt;&gt;&#10;&#13;&#9;"/>
        <s:text xml:space="preserve">A &amp; {B}<s:a><s:tspan> C </s:tspan> </s:a></s:text>
      </s:svg>`)
    const jsx = formatComponent(root, "ShapeIcon", "jsx")

    expect(jsx).toContain("export default function ShapeIcon(props)")
    expect(jsx).toContain('viewBox="0 0 24 24"')
    expect(jsx).toContain('className="my-icon"')
    expect(jsx).toContain('aria-label="A &amp; B"')
    expect(jsx).toContain("aria-valuenow={0.5}")
    expect(jsx).toContain('data-key="007"')
    expect(jsx).toContain("tabIndex={-1}")
    expect(jsx).toContain("{...props}")
    expect(jsx).toContain('id="002"')
    expect(jsx).toContain('fill="url(#002)"')
    expect(jsx).toContain('fillRule="evenodd"')
    expect(jsx).toContain('strokeWidth="2"')
    expect(jsx).toContain('strokeLinejoin="round"')
    expect(jsx).toContain('data-value="&quot;&lt;&gt;&#10;&#13;&#9;"')
    expect(jsx).toContain('xmlSpace="preserve"')
    expect(jsx).toContain('{"A & {B}"}')
    expect(jsx).toContain('{" C "}')
    expect(jsx).toContain('{" "}')
    expect(preview).toContain('<svg xmlns="http://www.w3.org/2000/svg"')
    expect(preview).toContain('stroke-width="2"')
  })

  test("keeps namespaced references and CSS strings with semicolons", () => {
    const { root, preview } =
      readSvg(`<svg xmlns:ref="http://www.w3.org/1999/xlink">
      <style><![CDATA[.badge { fill: red }]]></style>
      <g id="badge" style="not valid; fill: red; -ms-hyphens:auto; fill: blue;
        -webkit-mask-image: url(&quot;data:image/svg+xml;hello&quot;); --theme:&quot;A;B&quot;;" tabindex="1e999">
        <use ref:href="#badge" ref:arcrole="c"/>
      </g>
    </svg>`)
    const tsx = formatComponent(root, "Badge", "tsx")
    expect(tsx).toContain('props: import("react").SVGProps<SVGSVGElement>')
    expect(tsx).toContain('{".badge { fill: red }"}')
    expect(tsx).toContain('msHyphens: "auto", fill: "blue"')
    expect(tsx).toContain('msHyphens: "auto"')
    expect(tsx).toContain('WebkitMaskImage: "url(data:image/svg+xml;hello)"')
    expect(tsx).toContain('"--theme": "\\"A;B\\""')
    expect(tsx).toContain('as import("react").CSSProperties')
    expect(formatComponent(root, "Badge", "jsx")).toContain(
      'style={{ msHyphens: "auto"'
    )
    expect(tsx).toContain('tabIndex="1e999"')
    expect(tsx).toContain('xlinkHref="#badge"')
    expect(tsx).toContain('xlinkArcrole="c"')
    expect(preview).toContain('xlink:href="#badge"')
    expect(preview).toContain('xmlns:xlink="http://www.w3.org/1999/xlink"')
    expect(preview).toContain(".badge { fill: red }")
  })

  test("preserves valid SVG properties missing from React intrinsic TSX types", () => {
    const { root } = readSvg(`<svg xmlns:xlink="http://www.w3.org/1999/xlink">
      <title xml:lang="fr">Montagne</title>
      <mask mask-type="alpha"><rect width="12" height="12"/></mask>
      <image decoding="async" transform-origin="50% 50%"/>
      <path fill-rule="evenodd" stroke-linejoin="arcs" stroke-linecap="round"/>
      <a href="#mark" xlink:href="#mark" aria-label="Link" xml:id="link"><text>Link</text></a>
    </svg>`)
    const tsx = formatComponent(root, "Mountain", "tsx")
    for (const prop of [
      'xmlLang: "fr"',
      'maskType: "alpha"',
      'decoding: "async"',
      'transformOrigin: "50% 50%"',
      'strokeLinejoin: "arcs"',
      'xlinkHref: "#mark"',
    ]) {
      expect(tsx).toContain(`{...({ ${prop} } as Record<string, string>)}`)
    }
    expect(tsx).toContain('fillRule="evenodd"')
    expect(tsx).toContain('strokeLinecap="round"')
    expect(tsx).toContain('aria-label="Link"')
    expect(tsx).toContain('href="#mark"')
    expect(tsx).toContain(
      '{...({ "xml:id": "link" } as Record<string, string>)}'
    )
    expect(formatComponent(root, "Mountain", "jsx")).toContain(
      '{...{ "xml:id": "link" }}'
    )
    expect(formatComponent(root, "Mountain", "jsx")).toContain(
      'maskType="alpha"'
    )
  })

  test("omits scripting, embedded HTML, editor metadata and React-reserved props", () => {
    const { root, preview } =
      readSvg(`<svg xmlns:e="urn:editor" onclick="ignored()"
      dangerouslySetInnerHTML="untrusted" bad.name="skip" e:name="ignored" Constructor="ignored" __proto__="ignored" toString="kept">
      <script>ignored()</script>
      <foreignObject><div xmlns="http://www.w3.org/1999/xhtml">ignored</div></foreignObject>
      <metadata><e:editor>ignored</e:editor></metadata>
      <e:editor><circle r="2"/></e:editor>
      <a href="/local" ref="ignored"><text>Hello<![CDATA[ & ]]><!--ignore-->World</text></a>
      <Uppercase/>
    </svg>`)
    const jsx = formatComponent(root, "CleanSvg", "jsx")
    expect(jsx).toContain('<a href="/local">')
    expect(jsx).toContain('toString="kept"')
    expect(jsx).toContain('{"Hello & World"}')
    expect(jsx).not.toMatch(
      /script|foreignObject|metadata|bad\.name|Uppercase|ignored/
    )
    expect(preview).not.toMatch(/ignored|bad\.name/)
  })

  test("detects unusable markup while leaving !important to SVG stylesheets", () => {
    for (const source of [
      "",
      "<div/>",
      "<svg xmlns='urn:wrong'/>",
      "<svg><rect></svg>",
      "<svg/><svg/>",
    ]) {
      expect(parseSvg(source)).toEqual({ state: "invalidSvg" })
    }
    expect(parseSvg('<svg style="color:red !important"/>')).toEqual({
      state: "importantStyle",
    })
    const { root } = readSvg("<svg/>")
    const invalidIndex = readSvg('<svg tabindex="auto"/>')
    expect(formatComponent(invalidIndex.root, "Icon", "jsx")).toContain(
      'tabIndex="auto"'
    )
    expect(formatComponent(root, "Icon", "jsx")).toContain("<svg {...props} />")
    const wide = readSvg(`<svg data-note="${"x".repeat(96)}"/>`)
    expect(formatComponent(wide.root, "Icon", "jsx")).toContain(
      "{...props}\n    />"
    )
  })

  test("suggests a valid component name for file names", () => {
    expect(nameFromFilename("two-tone_icon.SVG")).toBe("TwoToneIcon")
    expect(nameFromFilename("24px-icon.svg")).toBe("Svg24pxIcon")
    expect(nameFromFilename("矢量.svg")).toBe("Svg矢量")
    expect(nameFromFilename("e\u0301toile.svg")).toBe("Étoile")
    expect(nameFromFilename("✨.svg")).toBe("SvgIcon")
    expect(isComponentName("X1_$")).toBe(true)
    expect(isComponentName("arrow-icon")).toBe(false)
  })
})
