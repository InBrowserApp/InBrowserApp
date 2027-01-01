import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "magnet",
  relatedGroups: ["analog-circuits"],
  tags: [
    "air core inductor",
    "coil inductance calculator",
    "coil turns calculator",
    "single layer solenoid",
    "Wheeler formula",
    "air wound coil",
    "microhenry",
  ],
  relatedTools: [
    "lc-resonant-frequency-calculator",
    "reactance-calculator",
    "awg-wire-size-converter",
    "speaker-crossover-calculator",
  ],
})
