import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "cagr-calculator",
    "compound-interest-calculator",
    "break-even-calculator",
    "simple-interest-calculator",
  ],
  tags: [
    "NPV calculator",
    "net present value",
    "discounted cash flow",
    "DCF",
    "discount rate",
    "present value of cash flows",
    "capital budgeting",
    "investment analysis",
  ],
})
