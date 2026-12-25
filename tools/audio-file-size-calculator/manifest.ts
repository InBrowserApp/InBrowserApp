import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "audio-recorder",
    "audio-converter",
    "media-info-viewer",
    "video-bitrate-calculator",
  ],
  tags: [
    "audio file size",
    "recording time",
    "WAV",
    "PCM",
    "MP3",
    "bitrate",
    "sample rate",
    "bit depth",
    "recording storage",
  ],
})
