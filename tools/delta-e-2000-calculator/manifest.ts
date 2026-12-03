import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "gauge",
  tags: [
    "delta e 2000",
    "ciede2000",
    "color difference",
    "cielab",
    "lab",
    "color tolerance",
    "print",
  ],
  relatedGroups: ["web-colors"],
  relatedTools: [
    "color-converter",
    "color-picker",
    "printer-test-page-generator",
  ],
})
