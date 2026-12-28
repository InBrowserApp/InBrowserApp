import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "droplets",
  tags: [
    "buoyancy",
    "buoyant force",
    "Archimedes principle",
    "water displacement",
    "float or sink",
    "submerged volume",
    "fluid density",
  ],
  relatedTools: [
    "density-calculator",
    "hydrostatic-pressure-calculator",
    "volume-calculator",
    "force-calculator",
  ],
})
