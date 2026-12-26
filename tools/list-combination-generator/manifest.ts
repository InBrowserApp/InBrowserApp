import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "list-tree",
  relatedTools: [
    "comma-separated-list-converter",
    "permutation-combination-calculator",
    "csv-editor",
    "list-comparer",
  ],
  tags: [
    "all combinations",
    "cartesian product",
    "combine lists",
    "cross join",
    "product variants",
    "keyword combinations",
    "test matrix",
  ],
})
