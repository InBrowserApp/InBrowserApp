import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "volume-2",
  relatedGroups: ["analog-circuits"],
  tags: [
    "L-pad calculator",
    "L pad attenuator",
    "speaker attenuation",
    "tweeter resistor",
    "impedance",
    "power dissipation",
    "dB",
    "passive crossover",
  ],
  relatedTools: [
    "speaker-crossover-calculator",
    "voltage-divider-calculator",
    "speaker-spl-calculator",
    "resistor-combination-calculator",
  ],
})
