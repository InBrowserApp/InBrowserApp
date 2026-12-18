import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  relatedTools: [
    "audio-test-signal-generator",
    "pomodoro-timer",
    "timer",
    "audio-spectrum-analyzer",
  ],
  tags: [
    "white noise generator",
    "pink noise",
    "brown noise",
    "red noise",
    "background noise",
    "sound masking",
    "sleep timer",
    "focus sounds",
  ],
})
