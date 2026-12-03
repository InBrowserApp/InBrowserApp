import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "box",
  tags: [
    "room mode calculator",
    "room acoustics",
    "standing waves",
    "room resonances",
    "acoustic treatment",
  ],
  relatedGroups: ["room-acoustics"],
  relatedTools: ["audio-test-signal-generator", "audio-spectrum-analyzer"],
})
