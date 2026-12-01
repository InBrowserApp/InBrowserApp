import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "merge",
  tags: ["audio", "stereo", "mono", "downmix", "channel", "wav", "convert"],
  relatedGroups: ["audio-channels"],
  relatedTools: ["stereo-channel-splitter", "audio-trimmer-merger"],
})
