import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "wind",
  tags: [
    "air changes per hour calculator",
    "ACH calculator",
    "CFM calculator",
    "room ventilation",
    "airflow",
    "HVAC",
    "clean air delivery rate",
    "m³/h",
    "L/s",
  ],
  relatedTools: [
    "volume-calculator",
    "pipe-flow-rate-calculator",
    "unit-converter",
  ],
})
