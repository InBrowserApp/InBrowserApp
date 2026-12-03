// @vitest-environment jsdom
import { describe, expect, it } from "vitest"
import { examples } from "../examples"
import { checkCatalog } from "./check"

const findings = (text: string, format: "xliff" | "po") =>
  checkCatalog(text, format).findings.map(({ type, details }) => [
    type,
    details,
  ])

describe("gettext PO", () => {
  it("checks fuzzy entries, blank strings and plural forms individually", () => {
    const result = checkCatalog(examples.po.content, "po")
    expect(result.checked).toBe(4)
    expect(
      result.findings.map(({ type, entry }) => [
        type,
        entry.location,
        entry.plural,
      ])
    ).toEqual([
      ["fuzzy", 8, undefined],
      ["missingPlaceholder", 12, 1],
      ["untranslated", 17, undefined],
    ])
  })

  it("handles comments, contexts, obsolete messages, line endings and escaped continuations", () => {
    const text = [
      '#~ msgid "Old %s"',
      '#~ msgstr ""',
      "#. Translator comment",
      "#, c-format",
      'msgctxt "Button"',
      'msgid ""',
      '"File \\"%1$s\\"\\t"',
      '"has \\x252$d items and \\045\\045."',
      'msgstr "%2$d éléments dans %1$s et %%."',
      'msgctxt "Menu"',
      'msgid "File"',
      'msgstr "Fichier"',
    ].join("\r\n")
    expect(checkCatalog(text, "po")).toEqual({ checked: 2, findings: [] })
  })

  it("reports missing and extra occurrences of placeholders and markup", () => {
    expect(
      findings(
        'msgid "<b>{count} {count} %s %d %(items)d</b><br>"\n' +
          'msgstr "<em>{count} {total} %d %s %(items)d</em><br />"',
        "po"
      )
    ).toEqual([
      ["missingPlaceholder", ["{count}", "%s", "%d"]],
      ["extraPlaceholder", ["{total}", "%d", "%s"]],
      ["missingTag", ["<b>", "</b>"]],
      ["extraTag", ["<em>", "</em>"]],
    ])
  })

  it("recognizes dynamic printf width and precision and positional reorderings", () => {
    const text = 'msgid "%*.*f %% {{name}}"\n'
    expect(findings(text + 'msgstr "%3$*1$.*2$f %% {{name}}"', "po")).toEqual(
      []
    )
    expect(findings(text + 'msgstr "Hola {{name}}"', "po")).toEqual([
      ["missingPlaceholder", ["%*.*f"]],
    ])
  })

  it("includes missing forms from the header and handles single-form catalogs", () => {
    const header = (count: number) =>
      'msgid ""\nmsgstr ""\n"Plural-Forms: nplurals=' +
      count +
      '; plural=0;\\n"\n'
    const entry =
      'msgid "One file"\nmsgid_plural "%d files"\nmsgstr[0] "%d 个文件"'
    expect(checkCatalog(header(1) + entry, "po")).toEqual({
      checked: 1,
      findings: [],
    })
    const result = checkCatalog(header(3) + entry, "po")
    expect(result.checked).toBe(3)
    expect(
      result.findings.map(({ type, entry }) => [type, entry.plural])
    ).toEqual([
      ["extraPlaceholder", 0],
      ["untranslated", 1],
      ["untranslated", 2],
    ])
  })

  it("checks plural strings in catalogs without a header", () => {
    expect(findings('msgid "One"\nmsgid_plural "Many"', "po")).toEqual([
      ["untranslated", []],
    ])
    expect(
      findings(
        'msgid "{value}"\nmsgid_plural "Many"\nmsgstr[0] "{value}"',
        "po"
      )
    ).toEqual([])
    expect(
      findings('msgid "Old"\nmsgstr ""\n\nmsgid "New"\nmsgstr "Nuevo"', "po")
    ).toEqual([["untranslated", []]])
  })

  it.each([
    'msgstr "Value"',
    'msgctxt "Label"',
    'msgid "Unclosed',
    '"Stray"',
    'msgid "OK"\nmsgstr "A"\nmsgstr "B"',
  ])("rejects malformed input %s", (text) => {
    expect(() => checkCatalog(text, "po")).toThrow(/PO|msgid/)
  })
})

describe("XLIFF", () => {
  it("checks inline codes and missing targets in XLIFF 2.0", () => {
    const result = checkCatalog(examples.xliff.content, "xliff")
    expect(result.checked).toBe(4)
    expect(
      result.findings.map(({ type, entry }) => [type, entry.location])
    ).toEqual([
      ["missingPlaceholder", "checkout / cart-count / 1"],
      ["missingTag", "checkout / checkout-link / 1"],
      ["untranslated", "checkout / order-reference / 1"],
    ])
  })

  it("matches namespaced 1.2 segments by ID and ignores locked units", () => {
    const text =
      '<x:xliff xmlns:x="urn:oasis:names:tc:xliff:document:1.2" version="1.2"><x:file><x:body>' +
      '<x:trans-unit id="welcome"><x:source>Welcome</x:source><x:seg-source>' +
      '<x:mrk mtype="seg" mid="a">Hi <x:x id="1"/>!</x:mrk><x:mrk mtype="seg" mid="b">Again</x:mrk>' +
      '</x:seg-source><x:target><x:mrk mtype="seg" mid="b">De nuevo</x:mrk><x:mrk mtype="seg" mid="a">Hola <x:x id="2"/>!</x:mrk></x:target></x:trans-unit>' +
      '<x:group translate="no"><x:trans-unit><x:source>Locked</x:source></x:trans-unit></x:group>' +
      "<x:trans-unit><x:source>&lt;strong&gt;Help&lt;/strong&gt;</x:source><x:target>Ayuda</x:target></x:trans-unit>" +
      "</x:body></x:file></x:xliff>"
    const result = checkCatalog(text, "xliff")
    expect(result.checked).toBe(3)
    expect(
      result.findings.map(({ type, details, entry }) => [
        type,
        details,
        entry.location,
      ])
    ).toEqual([
      ["missingTag", ['<x id="1"/>'], "1 / welcome / a"],
      ["extraTag", ['<x id="2"/>'], "1 / welcome / a"],
      ["missingTag", ["<strong>", "</strong>"], "1 / 3"],
    ])
  })

  it("keeps paired code text and skips code payload when checking placeholders", () => {
    const text =
      '<xliff version="1.2"><file id="app"><body><trans-unit id="title">' +
      '<source><![CDATA[Hi ]]><g id="1"><mrk>there</mrk></g> <ph id="2">%s</ph></source>' +
      '<target>Bonjour <g id="1">vous</g> <ph id="2">code</ph></target>' +
      "</trans-unit></body></file></xliff>"
    expect(checkCatalog(text, "xliff")).toEqual({ checked: 1, findings: [] })
  })

  it("reports untranslated states and code-only targets but keeps translate=yes overrides", () => {
    const text =
      '<xliff version="2.1"><file id="app"><group translate="no"><unit id="title" translate="yes">' +
      '<segment state="initial"><source>Welcome</source><target>Welcome</target></segment>' +
      '<segment><source>Continue <ph id="1"/></source><target><ph id="1"/></target></segment>' +
      '<segment><source><ph id="2"/></source><target><ph id="2"/></target></segment>' +
      "</unit></group></file></xliff>"
    expect(checkCatalog(text, "xliff").checked).toBe(3)
    expect(findings(text, "xliff")).toEqual([
      ["untranslated", []],
      ["untranslated", []],
    ])
  })

  it("uses whole-unit text with an unsegmented XLIFF 1.2 target", () => {
    const text =
      '<xliff version="1.2"><file id="app"><trans-unit id="title">' +
      '<source>Hi. Bye.</source><seg-source><mrk mtype="seg" mid="1">Hi.</mrk><mrk mtype="seg" mid="2">Bye.</mrk></seg-source>' +
      "<target>Bonjour. Au revoir.</target></trans-unit></file></xliff>"
    expect(checkCatalog(text, "xliff")).toEqual({ checked: 1, findings: [] })
  })

  it.each([
    "<nope/>",
    '<xliff version="1.0"/>',
    '<xliff version="2.0"><unclosed></xliff>',
  ])("rejects invalid XLIFF %s", (text) => {
    expect(() => checkCatalog(text, "xliff")).toThrow("Invalid XLIFF")
  })
})

it("handles PO catalog entries with missing targets and a header without plural settings", () => {
  const text =
    'msgid ""\nmsgstr "Language: es\\n"\n\nmsgid "First"\n\nmsgid "Second"\nmsgstr ""'
  expect(findings(text, "po")).toEqual([
    ["untranslated", []],
    ["untranslated", []],
  ])
  expect(checkCatalog('msgid ""', "po")).toEqual({ checked: 0, findings: [] })
})

it("checks XLIFF source-only segments and aligns anonymous 1.2 segments", () => {
  const text =
    '<xliff version="1.2"><file><trans-unit id="a">' +
    '<source>Hello. Bye.</source><seg-source><mrk mtype="seg">Hello.</mrk><mrk mtype="seg">Bye.</mrk></seg-source>' +
    '<target><mrk mtype="seg">Bonjour.</mrk><mrk mtype="seg"/></target></trans-unit>' +
    '<trans-unit id="b"><source>Translate me</source></trans-unit>' +
    '<trans-unit id="c"><source> </source><target/></trans-unit>' +
    '<trans-unit id="d"><source>More</source><seg-source><mrk mtype="seg">More</mrk></seg-source></trans-unit>' +
    "</file></xliff>"
  expect(
    checkCatalog(text, "xliff").findings.map(({ entry }) => entry.location)
  ).toEqual(["1 / a / 2", "1 / b", "1 / d / 1"])
})

it("compares inline copy and paired references even without element IDs", () => {
  const text =
    '<xliff version="2.1"><file id="f"><unit id="u"><segment>' +
    '<source>Hi <ph id="1"/><ec startRef="2"/><ph/><!-- editor note --></source>' +
    '<target>Hola <ph copyOf="1"/><ec startRef="2"/><ph/></target></segment></unit></file></xliff>'
  expect(checkCatalog(text, "xliff")).toEqual({ checked: 1, findings: [] })
  const older =
    '<xliff version="1.2"><file><trans-unit><source>Hi <bpt rid="1">&lt;b&gt;</bpt></source>' +
    '<target state="needs-translation">Hi <bpt rid="1">&lt;b&gt;</bpt></target></trans-unit></file></xliff>'
  expect(findings(older, "xliff")).toEqual([["untranslated", []]])
})

it("matches a target marker without an ID by position without ignoring conflicting IDs", () => {
  const text = (mid: string) =>
    '<xliff version="1.2"><file><trans-unit><source>Hi.</source>' +
    '<seg-source><mrk mtype="seg" mid="a">Hi.</mrk></seg-source>' +
    '<target><mrk mtype="seg"' +
    mid +
    ">Salut.</mrk></target></trans-unit></file></xliff>"
  expect(findings(text(""), "xliff")).toEqual([])
  expect(findings(text(' mid="b"'), "xliff")).toEqual([["untranslated", []]])
})
