import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  icon: "radio",
  relatedGroups: ["coordinate-conversion"],
  relatedTools: [
    "dms-coordinate-converter",
    "latitude-longitude-distance-calculator",
    "dipole-antenna-length-calculator",
    "plus-code-converter",
  ],
  tags: [
    "Maidenhead",
    "grid square",
    "QTH locator",
    "ham radio",
    "amateur radio",
    "latitude longitude",
    "grid distance",
    "bearing",
  ],
})
