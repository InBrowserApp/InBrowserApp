import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "network",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  tags: [
    "HAR to CSV",
    "HAR to Excel",
    "HTTP Archive",
    "Chrome DevTools",
    "network timings",
    "request log",
    "page performance",
    "waterfall",
  ],
  relatedGroups: ["http-inspection"],
  relatedTools: ["har-analyzer", "har-compare", "har-sanitizer", "csv-editor"],
})
