import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["text"],
  icon: "captions",
  tags: [
    "video",
    "subtitles",
    "captions",
    "automatic subtitles",
    "video transcription",
    "video to text",
    "txt transcript",
    "speech to text",
    "whisper",
    "webgpu",
    "srt",
    "mp4",
    "mkv",
    "soft subtitles",
  ],
  relatedGroups: ["video-subtitles", "speech-transcription"],
  relatedTools: [
    "mp4-subtitle-extractor",
    "burn-subtitles-into-video",
    "subtitle-converter",
    "audio-to-text",
  ],
})
