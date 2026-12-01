export const frames = {
  landscape: { width: 1280, height: 720 },
  square: { width: 720, height: 720 },
  portrait: { width: 720, height: 1280 },
}

export const backgrounds = {
  light: 0xf0f2f5,
  slate: 0x39475d,
  dark: 0x171c25,
}

export type Framing = keyof typeof frames
export type Dimensions = (typeof frames)[Framing]

export const defaults = {
  frame: "landscape" as Framing,
  duration: 6,
  background: "light" as keyof typeof backgrounds,
  elevation: 25,
  axis: "Y" as "Y" | "Z",
}

export type Settings = typeof defaults
