import type { AnimationResult } from "../animation-worker"
import type { Orientation } from "./orientation"

export type AnimationFormat = "apng" | "avif" | "gif" | "webp"
export type OutputFormat = AnimationFormat

export type Frame<Media = Blob> = {
  x: number
  y: number
  width: number
  height: number
  delay: number
  storedDelay?: number
  blend: boolean
  dispose: "keep" | "background" | "previous"
  image: () => Media
}

export type Animation = {
  width: number
  height: number
  plays: number
  frames: Frame[]
  orientation: Orientation
}

export type DecodedAnimation = Omit<Animation, "frames"> & {
  count: number
  frames: Iterable<Frame<Blob | ImageData>>
  close?: () => void
}

export type ConversionResult = AnimationResult & {
  width: number
  height: number
}

export type ConversionReply =
  | { result: ConversionResult }
  | { error: "invalid" | "limit" | "failed" }
