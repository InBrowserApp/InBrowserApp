export const fieldNames = [
  "title",
  "artist",
  "album",
  "albumArtist",
  "track",
  "year",
  "genre",
] as const
export type Field = (typeof fieldNames)[number]
export type Fields = Record<Field, string>
