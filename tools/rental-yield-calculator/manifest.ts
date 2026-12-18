import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "building-2",
  tags: [
    "rental yield",
    "gross yield",
    "net yield",
    "buy to let",
    "rental property",
    "vacancy rate",
    "net operating income",
  ],
  relatedTools: [
    "mortgage-calculator",
    "net-worth-calculator",
    "npv-calculator",
  ],
})
