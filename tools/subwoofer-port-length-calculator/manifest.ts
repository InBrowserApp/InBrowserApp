import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "volume-2",
  tags: [
    "subwoofer port length",
    "vent length",
    "box tuning frequency",
    "bass reflex",
    "round port",
    "speaker enclosure",
    "car audio",
  ],
  relatedTools: [
    "subwoofer-wiring-calculator",
    "speaker-spl-calculator",
    "volume-calculator",
    "speed-of-sound-calculator",
  ],
})
