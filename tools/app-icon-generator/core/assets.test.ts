import { describe, expect, it } from "vitest"
import {
  artworkPlacement,
  assetMetadata,
  iconAssets,
  normalizeBackground,
} from "./assets"

describe("app icon asset plan", () => {
  it("includes a single-image iOS catalog, five Android densities, and Play artwork", () => {
    const metadata = assetMetadata("#123ABC")
    expect(Object.keys(metadata)).toHaveLength(4)
    const ios = JSON.parse(metadata["ios/AppIcon.appiconset/Contents.json"]!)
    expect(ios.images).toEqual([
      {
        filename: "AppIcon.png",
        idiom: "universal",
        platform: "ios",
        size: "1024x1024",
      },
    ])
    expect(iconAssets.slice(0, 2)).toEqual([
      { path: "ios/AppIcon.appiconset/AppIcon.png", size: 1024, mode: "ios" },
      { path: "google-play/icon-512.png", size: 512, mode: "play" },
    ])
    expect(iconAssets).toHaveLength(17)
    for (const [density, legacy, adaptive] of [
      ["mdpi", 48, 108],
      ["hdpi", 72, 162],
      ["xhdpi", 96, 216],
      ["xxhdpi", 144, 324],
      ["xxxhdpi", 192, 432],
    ]) {
      expect(
        iconAssets.filter(({ path }) => path.includes(`/mipmap-${density}/`))
      ).toEqual([
        {
          path: `android/res/mipmap-${density}/ic_launcher.png`,
          size: legacy,
          mode: "legacy",
        },
        {
          path: `android/res/mipmap-${density}/ic_launcher_round.png`,
          size: legacy,
          mode: "round",
        },
        {
          path: `android/res/mipmap-${density}/ic_launcher_foreground.png`,
          size: adaptive,
          mode: "adaptive",
        },
      ])
    }
    const adaptive = metadata["android/res/mipmap-anydpi-v26/ic_launcher.xml"]
    expect(adaptive).toContain(
      'android:drawable="@color/ic_launcher_background"'
    )
    expect(adaptive).toContain(
      'android:drawable="@mipmap/ic_launcher_foreground"'
    )
    expect(
      metadata["android/res/mipmap-anydpi-v26/ic_launcher_round.xml"]
    ).toBe(adaptive)
    expect(metadata["android/res/values/ic_launcher_background.xml"]).toContain(
      '<color name="ic_launcher_background">#123ABC</color>'
    )
  })
})

describe("icon appearance", () => {
  it("accepts only opaque six-digit hex colors", () => {
    expect(normalizeBackground(" a4b5c6 ")).toBe("#A4B5C6")
    expect(normalizeBackground("#ff00aa")).toBe("#FF00AA")
    expect(normalizeBackground("#FFF")).toBeNull()
    expect(normalizeBackground("#FF00AA00")).toBeNull()
  })

  it("centers the complete artwork on the iOS and Play canvases", () => {
    expect(artworkPlacement(200, 100, 100, 100, "ios")).toEqual({
      x: 0,
      y: 25,
      width: 100,
      height: 50,
    })
    expect(artworkPlacement(100, 200, 100, 50, "play")).toEqual({
      x: 37.5,
      y: 25,
      width: 25,
      height: 50,
    })
  })

  it("keeps adaptive artwork inside the central circle and matches launcher previews", () => {
    for (const [width, height] of [
      [50, 50],
      [200, 100],
      [1, 300],
    ] as const) {
      const layer = artworkPlacement(width, height, 108, 100, "adaptive")
      const legacy = artworkPlacement(width, height, 72, 100, "legacy")
      expect(Math.hypot(layer.width, layer.height)).toBeCloseTo(66)
      expect(layer.x - legacy.x).toBeCloseTo(18)
      expect(layer.y - legacy.y).toBeCloseTo(18)
      expect(layer.width).toBeCloseTo(legacy.width)
      expect(layer.height).toBeCloseTo(legacy.height)
      const round = artworkPlacement(width, height, 72, 50, "round")
      expect(Math.hypot(round.width, round.height)).toBeCloseTo(33)
    }
  })
})
