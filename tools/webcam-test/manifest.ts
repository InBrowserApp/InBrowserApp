import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "camera",
  tags: ["camera", "webcam", "resolution", "frame rate", "fps", "test"],
  relatedGroups: ["camera-capture", "video-recording"],
  relatedTools: ["camera", "microphone-test"],
})
