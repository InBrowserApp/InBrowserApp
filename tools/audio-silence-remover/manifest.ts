import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "scissors",
  tags: ["audio", "silence", "remove", "trim", "pauses", "podcast", "wav"],
  relatedGroups: ["audio-cleanup"],
  relatedTools: ["audio-noise-reduction", "audio-trimmer-merger"],
})
