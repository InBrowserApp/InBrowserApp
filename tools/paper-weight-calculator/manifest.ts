import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["document"],
  icon: "layers",
  tags: [
    "paper weight calculator",
    "paper GSM",
    "grammage",
    "A4 sheet weight",
    "ream weight",
    "cardstock",
    "printing",
    "mailing",
  ],
  relatedTools: [
    "print-size-calculator",
    "envelope-printer",
    "dimensional-weight-calculator",
  ],
})
