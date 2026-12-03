import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "layers",
  tags: [
    "borehole",
    "boring log",
    "stratigraphy",
    "soil",
    "geotechnical",
    "csv",
    "svg",
  ],
  relatedTools: ["dem-elevation-profile", "csv-editor"],
})
