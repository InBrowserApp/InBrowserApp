import { describe, expect, it } from "vitest"
import { ScoreError, transposeMusicXml } from "./transpose"

function makeScore(content: string) {
  return `<score-partwise version="4.0"><part id="P1"><measure number="1">${content}</measure></part></score-partwise>`
}

function note(step: string, octave = 4, extras = "", alter = "") {
  return `<note><pitch><step>${step}</step>${alter}<octave>${octave}</octave></pitch><duration>1</duration>${extras}</note>`
}

function parse(xml: string) {
  return new DOMParser().parseFromString(xml, "application/xml")
}

describe("MusicXML transposition", () => {
  it("shifts the notes, key, accidentals and slash bass and keeps score timing and instruments", () => {
    const xml = makeScore(`
      <attributes><divisions>1</divisions><key><fifths>0</fifths><mode>major</mode></key>
      <time><beats>4</beats><beat-type>4</beat-type></time>
      <staff-details><staff-type>regular</staff-type></staff-details>
      <transpose><diatonic>-1</diatonic><chromatic>-2</chromatic></transpose></attributes>
      <harmony><root><root-step>C</root-step></root><kind>major</kind><bass><bass-step>E</bass-step></bass></harmony>
      ${note("C")}
      ${note("E")}
      ${note("C", 4, "", "<alter>1</alter>")}
      ${note("B", 4, '<accidental smufl="accidentalFlat">flat</accidental>', "<alter>-1</alter>")}
      <note><rest/><duration>1</duration></note>
      <note><unpitched><display-step>G</display-step><display-octave>4</display-octave></unpitched><duration>1</duration></note>
      <barline location="right"><bar-style>light-heavy</bar-style></barline>`)
    const result = transposeMusicXml(xml, 2)
    const score = parse(result)
    expect(result).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>/)
    expect(score.querySelector("key fifths")?.textContent).toBe("2")
    expect(score.querySelector("mode")?.textContent).toBe("major")
    expect(score.querySelector("transpose chromatic")?.textContent).toBe("-2")
    expect(score.querySelector("root-step")?.textContent).toBe("D")
    expect(score.querySelector("bass-step")?.textContent).toBe("F")
    expect(score.querySelector("bass-alter")?.textContent).toBe("1")
    expect(
      [...score.querySelectorAll("pitch step")].map((el) => el.textContent)
    ).toEqual(["D", "F", "D", "C"])
    expect(
      [...score.querySelectorAll("pitch octave")].map((el) => el.textContent)
    ).toEqual(["4", "4", "4", "5"])
    expect(score.querySelector("pitch alter")?.textContent).toBe("1")
    expect(score.querySelector("accidental")?.textContent).toBe("natural")
    expect(score.querySelector("accidental")?.hasAttribute("smufl")).toBe(false)
    expect(score.querySelector("time beats")?.textContent).toBe("4")
    expect(score.querySelectorAll("note duration")).toHaveLength(6)
    expect(score.querySelector("bar-style")?.textContent).toBe("light-heavy")
    expect(score.querySelector("note rest")).not.toBeNull()
    expect(score.querySelector("unpitched display-step")?.textContent).toBe("G")
  })

  it("uses the written key of each staff and respects backups and chord onsets", () => {
    const xml = makeScore(`
      <attributes><key><fifths>0</fifths></key><key number="2"><fifths>-3</fifths></key></attributes>
      ${note("D", 4, "<staff>1</staff>")}
      <attributes><key><cancel>0</cancel><fifths>-3</fifths></key></attributes>
      ${note("D", 4, "<staff>1</staff>")}
      <note><chord/><pitch><step>D</step><octave>4</octave></pitch><duration>1</duration></note>
      <backup><duration>2</duration></backup>
      ${note("D", 4, "<staff>2</staff>")}
      <backup><duration>1</duration></backup>
      ${note("D", 4, "<staff>1</staff>")}
      <forward><duration>1</duration></forward>
      <harmony><numeral><numeral-root>5</numeral-root><numeral-key><numeral-fifths>0</numeral-fifths><numeral-mode>major</numeral-mode></numeral-key></numeral><kind>major</kind></harmony>`)
    const score = parse(transposeMusicXml(xml, 1))
    expect(
      [...score.querySelectorAll("fifths")].map((el) => el.textContent)
    ).toEqual(["-5", "4", "4"])
    expect(score.querySelector("cancel")?.textContent).toBe("-5")
    expect(
      [...score.querySelectorAll("pitch step")].map((el) => el.textContent)
    ).toEqual(["E", "D", "D", "D", "E"])
    expect(score.querySelector("numeral-fifths")?.textContent).toBe("-5")
    expect(score.querySelector("numeral-root")?.textContent).toBe("5")
  })

  it("keeps timewise part context across measures and retains pitch spelling across octaves", () => {
    const xml = `<score-timewise><measure number="1">
      <part id="A"><attributes><key><fifths>-3</fifths></key></attributes>${note("D")}</part>
      <part id="B"><attributes><key><fifths>0</fifths></key></attributes>${note("D")}</part>
    </measure><measure number="2">
      <part id="A">${note("D")}</part><part id="B">${note("D")}</part>
    </measure></score-timewise>`
    const shifted = parse(transposeMusicXml(xml, 1))
    expect(
      [...shifted.querySelectorAll("pitch step")].map(
        (item) => item.textContent
      )
    ).toEqual(["D", "E", "D", "E"])
    const lower = parse(transposeMusicXml(xml, -12))
    expect(
      [...lower.querySelectorAll("octave")].map((item) => item.textContent)
    ).toEqual(["3", "3", "3", "3"])
    expect(
      [...lower.querySelectorAll("fifths")].map((item) => item.textContent)
    ).toEqual(["-3", "0"])
  })

  it("preserves a zero shift and accepts an XML namespace", () => {
    const xml = makeScore(note("E")).replace(
      "<score-partwise ",
      '<score-partwise xmlns="http://example.test/musicxml" '
    )
    const unchanged = parse(transposeMusicXml(xml, 0))
    expect(unchanged.querySelector("pitch step")?.textContent).toBe("E")
    const changed = parse(transposeMusicXml(xml, 2))
    expect(changed.querySelector("pitch alter")?.namespaceURI).toBe(
      "http://example.test/musicxml"
    )
  })

  it.each([
    "<different/>",
    "<parsererror/>",
    "<score-partwise/>",
    '<score-timewise><measure number="1"><part/></measure></score-timewise>',
    makeScore("<attributes><key><fifths></fifths></key></attributes>"),
    makeScore("<attributes><key><fifths>0.5</fifths></key></attributes>"),
    makeScore("<attributes><divisions>0</divisions></attributes>"),
    makeScore("<note><pitch/></note>"),
    makeScore(note("H")),
    makeScore(note("CD")),
    makeScore(note("D", -1)),
    makeScore(note("D", 10)),
    makeScore(note("D", 4.5)),
  ])("rejects a malformed score", (xml) => {
    expect(() => transposeMusicXml(xml, 2)).toThrow(ScoreError)
    expect(() => transposeMusicXml(xml, 2)).toThrow("invalidScore")
  })

  it.each([
    makeScore("<attributes><key><key-step>C</key-step></key></attributes>"),
    makeScore("<attributes><key/></attributes>"),
    makeScore(
      "<attributes><staff-details><staff-type>tablature</staff-type></staff-details></attributes>"
    ),
    makeScore("<harmony><frame/></harmony>"),
    makeScore(note("C", 4, "", "<alter>0.5</alter>")),
  ])("reports special notation", (xml) => {
    expect(() => transposeMusicXml(xml, -2)).toThrow("unsupportedNotation")
  })

  it("reports notes beyond the octave range", () => {
    expect(() => transposeMusicXml(makeScore(note("C", 0)), -2)).toThrow(
      "pitchOutOfRange"
    )
    expect(() => transposeMusicXml(makeScore(note("B", 9)), 2)).toThrow(
      "pitchOutOfRange"
    )
  })
})

it("keeps one declaration and preserves the MusicXML doctype", () => {
  const source =
    '<?xml version="1.0" encoding="ISO-8859-1"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n' +
    makeScore(note("C"))
  const result = transposeMusicXml(source, 2)
  expect(result.match(/<\?xml\b/g)).toHaveLength(1)
  expect(result).toContain("<!DOCTYPE score-partwise")
  expect(parse(result).querySelector("parsererror")).toBeNull()
  expect(parse(result).querySelector("step")?.textContent).toBe("D")
})

it("spells harmony at its time offset and preserves the no-chord marker", () => {
  const xml = makeScore(`
    <attributes><divisions>1</divisions><key><fifths>0</fifths></key></attributes>
    <harmony><root><root-step text="">C</root-step></root><kind text="N.C.">none</kind></harmony>
    <harmony><root><root-step>C</root-step></root><kind>major</kind><offset>1</offset></harmony>
    ${note("C")}
    <attributes><key><fifths>-5</fifths></key></attributes>
    ${note("C")}`)
  const score = parse(transposeMusicXml(xml, 1))
  expect(
    [...score.querySelectorAll("root-step")].map((item) => item.textContent)
  ).toEqual(["C", "C"])
  expect(score.querySelector("root-step")?.getAttribute("text")).toBe("")
  expect(score.querySelector("root-alter")?.textContent).toBe("1")
  expect(score.querySelector("offset")?.textContent).toBe("1")
  expect(
    [...score.querySelectorAll("step")].map((item) => item.textContent)
  ).toEqual(["D", "C"])
})

it("keeps MusicXML element prefixes on inserted alterations", () => {
  const xml = makeScore(note("E"))
    .replace(/<(\/?)([a-z-]+)/g, "<$1m:$2")
    .replace(
      "<m:score-partwise ",
      '<m:score-partwise xmlns:m="http://example.test/musicxml" '
    )
  const result = transposeMusicXml(xml, 2)
  expect(result).toContain("<m:alter>1</m:alter>")
})

it("replaces a stale custom chord spelling when an alteration or letter changes", () => {
  const source =
    makeScore(`<attributes><key><fifths>-7</fifths></key></attributes>
    <harmony><root><root-step text="F♭">F</root-step><root-alter print-object="no">-1</root-alter></root><kind>major</kind></harmony>
    <harmony><root><root-step text="F">F</root-step><root-alter print-object="no">0</root-alter></root><kind>major</kind></harmony>
    <harmony><root><root-step text="F">F</root-step></root><kind>major</kind></harmony>`)
  const shifted = parse(transposeMusicXml(source, 1))
  expect(
    [...shifted.querySelectorAll("root-step")].map((el) =>
      el.getAttribute("text")
    )
  ).toEqual([null, null, null])
  expect(
    [...shifted.querySelectorAll("root-alter")].map((el) => el.textContent)
  ).toEqual(["1", "1"])
  expect(
    shifted.querySelector("root-alter")?.hasAttribute("print-object")
  ).toBe(false)
  const octaves = parse(transposeMusicXml(source, 12))
  expect(octaves.querySelector("root-step")?.getAttribute("text")).toBe("F♭")
})
