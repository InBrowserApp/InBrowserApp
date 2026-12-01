export type IconMode = "ios" | "play" | "legacy" | "round" | "adaptive"
type IconAsset = { path: string; size: number; mode: IconMode }

const densities = [
  ["mdpi", 48, 108],
  ["hdpi", 72, 162],
  ["xhdpi", 96, 216],
  ["xxhdpi", 144, 324],
  ["xxxhdpi", 192, 432],
] as const

const iosSet = "ios/AppIcon.appiconset"
const res = "android/res"
const iosFilename = "AppIcon.png"

export const iconAssets: IconAsset[] = [
  { path: `${iosSet}/${iosFilename}`, size: 1024, mode: "ios" },
  { path: "google-play/icon-512.png", size: 512, mode: "play" },
  ...densities.flatMap<IconAsset>(([density, legacy, adaptive]) => {
    const folder = `${res}/mipmap-${density}`
    return [
      { path: `${folder}/ic_launcher.png`, size: legacy, mode: "legacy" },
      { path: `${folder}/ic_launcher_round.png`, size: legacy, mode: "round" },
      {
        path: `${folder}/ic_launcher_foreground.png`,
        size: adaptive,
        mode: "adaptive",
      },
    ]
  }),
]

const adaptiveXml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
  <background android:drawable="@color/ic_launcher_background" />
  <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`

export function assetMetadata(background: string) {
  const contents = {
    images: [
      {
        filename: iosFilename,
        idiom: "universal",
        platform: "ios",
        size: "1024x1024",
      },
    ],
    info: { author: "xcode", version: 1 },
  }
  return {
    [`${iosSet}/Contents.json`]: JSON.stringify(contents, null, 2) + "\n",
    [`${res}/mipmap-anydpi-v26/ic_launcher.xml`]: adaptiveXml,
    [`${res}/mipmap-anydpi-v26/ic_launcher_round.xml`]: adaptiveXml,
    [`${res}/values/ic_launcher_background.xml`]: `<?xml version="1.0" encoding="utf-8"?>
<resources>
  <color name="ic_launcher_background">${background}</color>
</resources>
`,
  }
}

export function normalizeBackground(value: string) {
  const match = /^#?([\da-f]{6})$/i.exec(value.trim())
  return match ? `#${match[1]!.toUpperCase()}` : null
}

export function artworkPlacement(
  width: number,
  height: number,
  edge: number,
  percentage: number,
  mode: IconMode
) {
  const area = (edge * percentage) / 100
  let scale: number
  if (mode === "ios" || mode === "play") {
    scale = area / Math.max(width, height)
  } else {
    // Keep the artwork inside a 66 dp circle on the 108 dp layer.
    // A flattened launcher preview shows the central 72 dp viewport.
    const viewport = mode === "adaptive" ? 108 : 72
    scale = (area * 66) / (viewport * Math.hypot(width, height))
  }
  const drawWidth = width * scale
  const drawHeight = height * scale
  return {
    x: (edge - drawWidth) / 2,
    y: (edge - drawHeight) / 2,
    width: drawWidth,
    height: drawHeight,
  }
}
