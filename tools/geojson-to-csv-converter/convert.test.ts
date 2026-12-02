import { describe, expect, it } from "vitest"
import { convertGeoJson, NoPropertiesError } from "./convert"

async function csvText(output: Blob) {
  return new TextDecoder().decode(await output.arrayBuffer())
}

describe("convertGeoJson", () => {
  it("exports the union of property keys and preserves exact values", async () => {
    const result = convertGeoJson(`\uFEFF{
      "type": "FeatureCollection",
      "features": [
        { "type": "Feature", "id": "not a column", "geometry": null, "properties": {
          "name": "서울, \\"한강\\"\\n公園", "id": 9007199254740993,
          "nested": {"values":[9007199254740995,true]}, "optional": null
        } },
        { "type": "Feature", "properties": { "name": "岸辺", "late": false } },
        { "type": "Feature", "properties": null }
      ]
    }`)

    expect(result.columns).toEqual(["name", "id", "nested", "optional", "late"])
    expect(result.preview).toEqual([
      [
        '서울, "한강"\n公園',
        "9007199254740993",
        '{"values":[9007199254740995,true]}',
        "",
        "",
      ],
      ["岸辺", "", "", "", "false"],
      ["", "", "", "", ""],
    ])
    expect(
      new Uint8Array(await result.output.slice(0, 3).arrayBuffer())
    ).toEqual(new Uint8Array([0xef, 0xbb, 0xbf]))
    expect(await csvText(result.output)).toBe(
      'name,id,nested,optional,late\r\n"서울, ""한강""\n公園",9007199254740993,"{""values"":[9007199254740995,true]}",,\r\n岸辺,,,,false\r\n,,,,\r\n'
    )
  })

  it("includes all rows in the download and limits the preview", async () => {
    const features = Array.from({ length: 25 }, (_, index) => ({
      type: "Feature",
      properties: { index },
    }))
    const result = convertGeoJson(
      JSON.stringify({ type: "FeatureCollection", features })
    )

    expect(result.count).toBe(25)
    expect(result.preview).toHaveLength(20)
    expect(result.originalOutput).toBeUndefined()
    expect(await csvText(result.output)).toMatch(/\r\n23\r\n24\r\n$/)
  })

  it("escapes formula-like text in spreadsheet exports and retains an exact alternative", async () => {
    const result = convertGeoJson(`{
      "type": "Feature", "properties": {
        "=a": "=2+3", "'=a": "@B", "full-width": "＋some text", "measurement": -3.0e+21
      }
    }`)

    expect(result.preview).toEqual([["=2+3", "@B", "＋some text", "-3.0e+21"]])
    expect(await csvText(result.output)).toBe(
      "'=a,''=a,full-width,measurement\r\n'=2+3,'@B,'＋some text,-3.0e+21\r\n"
    )
    expect(await csvText(result.originalOutput!)).toBe(
      "=a,'=a,full-width,measurement\r\n=2+3,@B,＋some text,-3.0e+21\r\n"
    )
  })

  it("accepts a single feature and distinguishes an empty table from invalid input", async () => {
    const result = convertGeoJson('{"type":"Feature","properties":{"":""}}')
    expect(await csvText(result.output)).toBe('""\r\n""\r\n')
    expect(() =>
      convertGeoJson('{"type":"Feature","properties":null}')
    ).toThrow(NoPropertiesError)
    expect(() =>
      convertGeoJson('{"type":"FeatureCollection","features":[]}')
    ).toThrow("No feature properties")
    expect(() =>
      convertGeoJson('{"type":"Point","coordinates":[1,2]}')
    ).toThrow("Invalid GeoJSON feature")
    expect(() => convertGeoJson('{"type":"Feature","properties":42}')).toThrow(
      "Invalid GeoJSON feature"
    )
  })
})
