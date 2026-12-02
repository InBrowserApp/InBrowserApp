export type Cue = { start: number; end: number; text: string }

type ErrorCode =
  | "empty"
  | "unsupported"
  | "invalid"
  | "timing"
  | "invalidOptions"
  | "encodingError"
  | "noCues"

export class SubtitleError extends Error {
  constructor(public code: ErrorCode) {
    super(code)
  }
}
