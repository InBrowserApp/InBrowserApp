import { describe, expect, it } from "vitest"
import { FRAME_RATES } from "@workspace/timecode"
import { edlClipList, readEdl } from "./edl"
import { parseFcpXml } from "./fcpxml"
import { displayTime, matchingRate, parseTime } from "./rational-time"
import { clipListCsv } from "../export"

const frameRate = (id: string) => FRAME_RATES.find((rate) => rate.id === id)!

describe("CMX 3600 clip list", () => {
  it("reads cuts, names and incoming sides of dissolves, with record duration in actual seconds", () => {
    const data = readEdl(
      [
        "TITLE: Interview",
        "FCM: NON-DROP FRAME",
        "001 AX V C 00:00:00:00 00:00:01:00 01:00:00:00 01:00:01:00",
        "* FROM CLIP NAME: =Incoming.mov",
        "002 AX V C 00:00:01:00 00:00:01:00 01:00:01:00 01:00:01:00",
        "002 BX V D 010 00:00:03:00 00:00:03:12 01:00:01:00 01:00:01:12",
        "* FROM CLIP NAME: A.mov",
        "* TO CLIP NAME: B.mov",
      ].join("\r\n")
    )
    const list = edlClipList(data, frameRate("23.976"))
    expect(data.needsDropRate).toBe(false)
    expect(list.skipped).toEqual([])
    expect(list.rows).toMatchObject([
      {
        clip: "=Incoming.mov",
        sequence: "Interview",
        frames: 24,
        duration: 1.001,
        event: "001",
      },
      { clip: "B.mov", reel: "BX", edit: "D", frames: 12, duration: 0.5005 },
    ])
    expect(clipListCsv(list)).toContain("'=Incoming.mov")
  })

  it("honors drop-frame labels and explicit FCM with colons, including midnight wrap", () => {
    const document = readEdl(
      [
        "FCM: DROP FRAME",
        "001 A1 V C 00:00:59:29 00:01:00:02 23:59:59:29 00:00:00:00",
        "FCM: NON-DROP FRAME",
        "002 A2 A C 00:00:59;29 00:01:00;02 00:00:00;00 00:00:00;02",
        "003 A3 A C 00:00:59:29 00:01:00:02 00:00:00:00 00:00:00:03",
      ].join("\n")
    )
    expect(document.needsDropRate).toBe(true)
    const result = edlClipList(document, frameRate("29.97-ndf"))
    expect(
      result.rows.map(({ clip, frames, sourceIn }) => [clip, frames, sourceIn])
    ).toEqual([
      ["A1", 1, "00:00:59:29"],
      ["A2", 2, "00:00:59;29"],
      ["A3", 3, "00:00:59:29"],
    ])
    expect(result.skipped).toEqual([])
  })

  it("reports malformed events, invalid labels, unsupported edits and zero-length events", () => {
    const document = readEdl(
      [
        "* FROM CLIP NAME: detached",
        "001 invalid",
        "002 AX V C 00:00:01:00 00:00:02:00 01:00:01:00 01:00:01:00",
        "003 BL V C 00:00:01:00 00:00:02:00 01:00:01:00 01:00:02:00",
        "004 AX V X 00:00:01:00 00:00:02:00 01:00:01:00 01:00:02:00",
        "005 AX V C 00:00:01:29 00:00:02:00 01:00:01:00 01:00:02:00",
        "006 AX V C 00:00:01:00 00:00:02:00 01:00:03:00 01:00:02:00",
        "007 AX V C HH:01:00:00 00:00:02:00 01:00:01:00 01:00:02:00",
        "008 AX V C 00:00:01:00 00:00:02:00 01:00:01:00 01:00:02:00",
      ].join("\r")
    )
    const list = edlClipList(document, frameRate("24"))
    expect(list.rows).toMatchObject([{ event: "008", clip: "AX", frames: 24 }])
    expect(list.skipped).toEqual([
      { label: 2, issue: "invalidTiming" },
      { label: 3, issue: "invalidTiming" },
      { label: 4, issue: "unsupported" },
      { label: 5, issue: "unsupported" },
      { label: 6, issue: "invalidTiming" },
      { label: 7, issue: "invalidTiming" },
      { label: 8, issue: "invalidTiming" },
    ])
  })
})

describe("Final Cut Pro clip list", () => {
  it("keeps frame-accurate source coordinates and projects connected clips on absolute timeline time", () => {
    const result = parseFcpXml(`<?xml version="1.0"?>
<!DOCTYPE fcpxml>
<fcpxml version="1.10"><resources>
  <format id="f" frameDuration="1/24s"/>
  <asset id="a" name="Interview.mov" start="3610s" duration="5s" format="f"/>
  <asset id="b" name="Room tone.wav" start="0s" duration="1s"/>
</resources><library><event><project name="Episode"><sequence tcStart="3600s" format="f"><spine>
  <asset-clip name="Select A" ref="a" offset="3600s" start="3610s" duration="3/2s">
    <asset-clip ref="b" lane="-1" offset="7221/2s" start="1/48s" duration="1/2s"/>
    <marker value="A marker" start="3610s" duration="1/24s"/>
  </asset-clip>
  <gap offset="7203/2s" start="20s" duration="2s">
    <asset-clip ref="b" lane="-2" offset="20s"/>
  </gap>
</spine></sequence></project></event></library></fcpxml>`)
    expect(result.skipped).toEqual([])
    expect(result.rows).toMatchObject([
      {
        sequence: "Episode",
        clip: "Interview.mov",
        lane: "0",
        sourceIn: "01:00:10:00",
        sourceOut: "01:00:11:12",
        timelineIn: "01:00:00:00",
        timelineOut: "01:00:01:12",
        duration: 1.5,
      },
      {
        clip: "Room tone.wav",
        lane: "-1",
        sourceIn: "1/48s",
        timelineIn: "01:00:00:12",
        exact: ["1/48", "25/48", "7201/2", "3601", "1/2"],
      },
      {
        clip: "Room tone.wav",
        lane: "-2",
        sourceIn: "0s",
        timelineIn: "01:00:01:12",
        duration: 1,
      },
    ])
    expect(clipListCsv(result)).toContain(
      "Episode,Room tone.wav,1/48s,25/48s,01:00:00:12,01:00:01:00,0.5,-1,1/48s,25/48s,7201/2s,3601s,1/2s"
    )
  })

  it("reports skipped complex, invalid and unresolved edits but still emits usable rows", () => {
    const result = parseFcpXml(`<fcpxml><resources>
      <asset id="a" name="Usable" duration="2s"/>
      <asset id="b"/>
      <format frameDuration="1/24s"/>
    </resources><project><sequence><spine>
      <asset-clip name="Disabled" ref="a" enabled="0"/>
      <mc-clip name="Group"/>
      <asset-clip name="Retimed" ref="a"><timeMap/></asset-clip>
      <asset-clip name="Conformed" ref="a"><conform-rate/></asset-clip>
      <asset-clip name="Split edit" ref="a" audioStart="1s"/>
      <asset-clip name="Bad audio duration" ref="a" audioDuration="1s"/>
      <asset-clip name="Missing media"/>
      <asset-clip ref="missing"/>
      <asset-clip name="Invalid length" ref="b"/>
      <asset-clip name="Zero length" ref="a" duration="0s"/>
      <asset-clip name="Invalid offset" ref="a" offset="invalid"/>
      <asset-clip name="Invalid start" ref="a" start="invalid"/>
      <gap name="Invalid gap" offset="invalid"/>
      <gap start="invalid"/>
      <asset-clip ref="a"><conform-rate scaleEnabled="0"/></asset-clip>
    </spine></sequence></project><project name="No sequence"/>
    <project name="No spine"><sequence/></project></fcpxml>`)
    expect(result.rows).toMatchObject([
      { clip: "Usable", sequence: "", duration: 2 },
    ])
    expect(result.skipped).toEqual([
      { label: "Group", issue: "unsupported" },
      { label: "Retimed", issue: "unsupported" },
      { label: "Conformed", issue: "unsupported" },
      { label: "Split edit", issue: "unsupported" },
      { label: "Bad audio duration", issue: "unsupported" },
      { label: "Missing media", issue: "missingAsset" },
      { label: "missing", issue: "missingAsset" },
      { label: "Invalid length", issue: "invalidTiming" },
      { label: "Zero length", issue: "invalidTiming" },
      { label: "Invalid offset", issue: "invalidTiming" },
      { label: "Invalid start", issue: "invalidTiming" },
      { label: "Invalid gap", issue: "invalidTiming" },
      { label: "gap", issue: "invalidTiming" },
    ])
  })

  it("rejects other XML roots, malformed XML and custom DTD/entity declarations", () => {
    for (const text of [
      "<xmeml/>",
      "<fcpxml><bad></fcpxml>",
      '<!DOCTYPE fcpxml SYSTEM "https://example.test/external"><fcpxml/>',
      '<!ENTITY a "something"><fcpxml/>',
    ]) {
      expect(() => parseFcpXml(text)).toThrow("invalidFile")
    }
  })

  it("formats declared drop-frame rates and keeps exact times outside frame alignment", () => {
    const rate = matchingRate(parseTime("1001/30000s"), true)
    expect(rate?.id).toBe("29.97-df")
    expect(displayTime(parseTime("3003/50s")!, rate)).toBe("00:01:00;02")
    expect(displayTime(parseTime("-1/24s")!, frameRate("24"))).toBe("-1/24s")
    expect(
      displayTime(parseTime("999999999999999999s")!, frameRate("24"))
    ).toBe("999999999999999999s")
    expect(parseTime("10/0s")).toBeUndefined()
    expect(matchingRate(parseTime("1/24s"), true)).toBeUndefined()
  })
})

it("falls back to a source basename and exports the EDL rate and counting modes", () => {
  const list = edlClipList(
    readEdl(
      [
        "* SOURCE FILE: ignored",
        "001 AX A W001 005 00:00:00;00 00:00:00;10 01:00:00:00 01:00:00:10",
        "* SOURCE FILE: C:\\recording\\Mix.wav",
        "002 BX V D 010 00:00:01:00 00:00:02:00 01:00:00:10 01:00:01:10",
        "* FROM CLIP NAME: Nearby.mov",
      ].join("\n")
    ),
    frameRate("29.97-ndf")
  )
  expect(list.rows).toMatchObject([
    {
      clip: "Mix.wav",
      frameRate: "29.97",
      sourceMode: "DF",
      timelineMode: "NDF",
    },
    {
      clip: "Nearby.mov",
      frameRate: "29.97",
      sourceMode: "NDF",
      timelineMode: "NDF",
    },
  ])
  expect(clipListCsv(list)).toContain(
    "duration_frames,frame_rate,source_timecode_mode,timeline_timecode_mode"
  )
  expect(clipListCsv(list)).toContain(",10,29.97,DF,NDF")
})

it("uses available clip names and walks media anchored to a title", () => {
  const xml =
    '<fcpxml><resources><asset id="a" duration="1s"/></resources><project><sequence><spine><title start="13s" offset="12s"><asset-clip name="Alt angle" ref="a" offset="13s"/></title><asset-clip/><story><asset-clip ref="a"/></story></spine></sequence></project></fcpxml>'
  const result = parseFcpXml(xml)
  expect(result.rows).toMatchObject([{ clip: "Alt angle", timelineIn: "12s" }])
  expect(result.skipped).toEqual([
    { label: "asset-clip", issue: "missingAsset" },
    { label: "story", issue: "unsupported" },
  ])
  expect(parseFcpXml("<fcpxml/>").rows).toEqual([])
})

it("keeps timeline mode from the first FCM when a later reel changes source mode", () => {
  const list = edlClipList(
    readEdl(
      [
        "TITLE: Mixed counting modes",
        "FCM: NON-DROP FRAME",
        "001 A1 V C 00:00:01:00 00:00:01:01 01:00:59:28 01:00:59:29",
        "FCM: DROP FRAME",
        "002 A2 V C 00:00:59:29 00:01:00:02 01:00:59:29 01:01:00:00",
        "TITLE: Another sequence",
        "1 brief note",
        "3 A3 V C 00:00:59:29 00:01:00:00 01:00:59:29 01:01:00:00",
      ].join("\n")
    ),
    frameRate("29.97-ndf")
  )
  expect(list.skipped).toEqual([])
  expect(
    list.rows.map(({ frames, sourceMode, timelineMode }) => [
      frames,
      sourceMode,
      timelineMode,
    ])
  ).toEqual([
    [1, "NDF", "NDF"],
    [1, "DF", "NDF"],
    [1, "NDF", "NDF"],
  ])
})

it("prefers the original media basename over a renamed clip when the asset has no name", () => {
  const xml =
    '<fcpxml><resources><asset id="a" duration="1s"><media-rep kind="proxy-media" src="file:///proxy/not-original.mov"/><media-rep kind="original-media" src="file:///Media/Angle%20A.mov"/></asset><asset id="b" src="file:///Media/Angle%B.mov" duration="1s"/></resources><project><sequence><spine><asset-clip ref="a" name="Renamed timeline clip"/><asset-clip ref="b"/></spine></sequence></project></fcpxml>'
  expect(parseFcpXml(xml).rows.map(({ clip }) => clip)).toEqual([
    "Angle A.mov",
    "Angle%B.mov",
  ])
})
