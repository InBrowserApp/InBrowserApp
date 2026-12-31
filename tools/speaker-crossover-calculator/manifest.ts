import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "volume-2",
  relatedGroups: ["analog-circuits"],
  tags: [
    "speaker crossover calculator",
    "2-way crossover",
    "passive crossover",
    "woofer",
    "tweeter",
    "Butterworth",
    "Linkwitz-Riley",
    "low-pass filter",
    "high-pass filter",
    "inductor",
    "capacitor",
  ],
  relatedTools: [
    "speaker-spl-calculator",
    "reactance-calculator",
    "rc-rlc-bode-plot",
    "subwoofer-wiring-calculator",
  ],
})
