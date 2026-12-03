import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["random", "math"],
  relatedGroups: ["data-statistics"],
  relatedTools: ["csv-editor", "random-number-generator"],
  icon: "table-2",
  tags: [
    "random sample",
    "csv sampler",
    "tsv",
    "random rows",
    "sampling without replacement",
    "seeded sampling",
  ],
})
