export const framesByField = {
  title: "TIT2",
  artist: "TPE1",
  album: "TALB",
  albumArtist: "TPE2",
  track: "TRCK",
  year: "TYER",
  genre: "TCON",
} as const

export type Field = keyof typeof framesByField
export const fieldNames = Object.keys(framesByField) as Field[]
export type Fields = Record<Field, string>
