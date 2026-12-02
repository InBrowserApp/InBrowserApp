export type Request = { bytes: ArrayBuffer; pages: number[] }
export type Result =
  | {
      status: "ready"
      bytes: ArrayBuffer
      remainingColor: boolean
      signed: boolean
    }
  | { status: "protected" | "convertError" }
