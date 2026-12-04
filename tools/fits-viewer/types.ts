import type en from "./messages/en.json"

export type Messages = typeof en

export type Unit = {
  name: string
  kind: string
  axes: number[]
  previewable: boolean
  cards: string[]
}

export type Frame = {
  width: number
  height: number
  values: Float64Array<ArrayBuffer>
  auto: [number, number]
  full: [number, number]
}

export type Request =
  | { type: "open"; file: File }
  | { type: "image"; index: number; plane: number; id: number }

export type Reply =
  | { type: "opened"; units: Unit[] }
  | { type: "failed" }
  | {
      type: "image"
      id: number
      index: number
      plane: number
      frame: Frame | null
    }
