import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  tags: ["audio", "noise", "reduction", "denoise", "background", "hiss", "wav"],
  relatedGroups: ["audio-cleanup"],
  relatedTools: ["audio-silence-remover", "audio-loudness-normalizer"],
})
