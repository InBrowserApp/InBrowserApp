import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "scissors",
  tags: [
    "audio",
    "trim",
    "cut",
    "merge",
    "join",
    "wav",
    "mp3",
    "aac",
    "opus",
    "sound",
  ],
  relatedGroups: ["audio-cleanup"],
  relatedTools: ["audio-silence-remover", "audio-loudness-normalizer"],
})
