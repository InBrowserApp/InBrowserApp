import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "chart-spline",
  relatedTools: ["image-cropper", "csv-editor", "csv-to-xlsx-converter"],
  tags: [
    "plot digitizer",
    "graph digitizer",
    "extract data from graph image",
    "chart to csv",
    "line chart",
    "scatter plot",
    "axis calibration",
    "log scale",
  ],
})
