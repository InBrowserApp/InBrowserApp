export type Preset = "high" | "balanced" | "small"
export type Result =
  | { kind: "ready"; output: Blob }
  | { kind: "invalid" | "failed" | "noPictures" | "noSavings" }
export type Update = Result | { kind: "progress"; done: number; total: number }
