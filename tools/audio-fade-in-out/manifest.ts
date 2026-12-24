import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  tags: [
    "fade in audio",
    "fade out audio",
    "audio fade",
    "fade MP3",
    "WAV",
    "volume envelope",
    "podcast",
  ],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "audio-trimmer-merger",
    "audio-volume-changer",
    "audio-converter",
  ],
})
