import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "music",
  secondaryCategories: ["audio"],
  icon: "music",
  relatedTools: [
    "chromatic-tuner",
    "audio-test-signal-generator",
    "online-piano",
  ],
  tags: [
    "note frequency calculator",
    "note to frequency",
    "frequency to note",
    "Hz to MIDI",
    "MIDI note number",
    "pitch",
    "equal temperament",
    "A440",
    "cents",
    "middle C",
  ],
})
