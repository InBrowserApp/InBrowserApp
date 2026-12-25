import type { ComponentProps } from "react"
import type { Preview } from "@workspace/ui/components/tool/animation-maker/preview"
import type { AnimationResult } from "@workspace/raster-image/animation-worker"
import type { ClipPlan } from "@workspace/raster-image/video-clip"
export type Messages = Record<
  | "chooseVideo"
  | "dropVideo"
  | "formats"
  | "privacy"
  | "changeVideo"
  | "sourceVideo"
  | "loading"
  | "videoError"
  | "clip"
  | "clipRange"
  | "start"
  | "end"
  | "frameRate"
  | "width"
  | "convert"
  | "cancel"
  | "progress"
  | "ready"
  | "rangeError"
  | "widthError"
  | "workLimit"
  | "convertError",
  string
>
export type ClipProps = {
  messages: Messages
  previewMessages: ComponentProps<typeof Preview>["messages"]
  language: string
}
export type ConverterProps = ClipProps & {
  format: "gif" | "webp"
  convertVideo: (
    url: string,
    plan: ClipPlan,
    signal: AbortSignal,
    onProgress: (done: number) => void
  ) => Promise<AnimationResult>
}
