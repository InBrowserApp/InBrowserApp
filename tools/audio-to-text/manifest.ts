import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["text"],
  icon: "captions",
  tags: [
    "audio",
    "recording",
    "audio transcription",
    "audio transcriber",
    "speech to text",
    "whisper",
    "meeting recording",
    "voice memo",
    "subtitles",
    "timestamps",
    "txt",
    "srt",
    "vtt",
  ],
  relatedGroups: ["speech-transcription"],
  relatedTools: ["video-subtitle-generator", "audio-recorder"],
})
