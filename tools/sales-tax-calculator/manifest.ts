import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["financial-calculators"],
  relatedTools: ["gross-margin-markup-calculator", "eu-vat-number-validator"],
  icon: "calculator",
  tags: [
    "sales tax",
    "VAT",
    "GST",
    "tax inclusive",
    "tax exclusive",
    "reverse tax",
  ],
})
