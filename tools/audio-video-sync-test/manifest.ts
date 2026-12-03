import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["audio", "device"],
  icon: "film",
  tags: [
    "audio video sync",
    "av sync",
    "lip sync",
    "audio delay",
    "latency",
    "mp4",
    "capture card",
    "test",
  ],
  relatedTools: ["webcam-test", "microphone-test", "refresh-rate-test"],
})
