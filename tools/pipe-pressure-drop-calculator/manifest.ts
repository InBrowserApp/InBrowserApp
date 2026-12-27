import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "droplets",
  tags: [
    "pipe pressure drop",
    "head loss",
    "pipe friction",
    "Darcy-Weisbach",
    "Colebrook",
    "pressure loss",
    "friction factor",
    "water flow",
    "Reynolds number",
    "psi",
    "kPa",
  ],
  relatedTools: [
    "pipe-flow-rate-calculator",
    "reynolds-number-calculator",
    "hydrostatic-pressure-calculator",
    "pipe-volume-calculator",
  ],
})
