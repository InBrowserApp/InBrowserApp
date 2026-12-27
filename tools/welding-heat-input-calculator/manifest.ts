import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "zap",
  tags: [
    "welding heat input",
    "arc energy",
    "travel speed",
    "kJ/mm",
    "kJ/in",
    "SMAW",
    "MIG",
    "MAG",
    "TIG",
    "GTAW",
    "GMAW",
    "thermal efficiency",
  ],
  relatedTools: [
    "ohms-law-calculator",
    "specific-heat-calculator",
    "watts-to-amps-calculator",
    "unit-converter",
  ],
})
