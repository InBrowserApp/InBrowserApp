import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["math"],
  icon: "chart-spline",
  relatedTools: [
    "csv-editor",
    "linear-regression-calculator",
    "csv-to-xlsx-converter",
    "image-cropper",
  ],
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
