export const presets = {
  quality: { maxSide: 2400, jpegQuality: 0.86 },
  balanced: { maxSide: 1650, jpegQuality: 0.74 },
  small: { maxSide: 1100, jpegQuality: 0.6 },
} as const

export const targetPresets = [
  presets.quality,
  presets.balanced,
  presets.small,
  { maxSide: 800, jpegQuality: 0.5 },
  { maxSide: 560, jpegQuality: 0.4 },
] as const

export type CompressionLevel = keyof typeof presets
export type CompressionSetting = CompressionLevel | { targetBytes: number }

export type CompressionRequest = {
  file: File
  setting: CompressionSetting
}

export type CompressionResult =
  | { status: "compressed"; blob: Blob }
  | { status: "noSavings" | "signed" | "alreadyFits" }
  | { status: "invalidPdf" | "encryptedPdf" | "compressionFailed" }
