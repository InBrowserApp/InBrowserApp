import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "wind",
  tags: [
    "duct velocity calculator",
    "airflow calculator",
    "CFM to FPM",
    "HVAC duct sizing",
    "round duct",
    "rectangular duct",
    "air speed",
    "ventilation",
    "m³/h",
  ],
  relatedTools: [
    "air-changes-per-hour-calculator",
    "pipe-flow-rate-calculator",
    "area-calculator",
    "unit-converter",
  ],
})
