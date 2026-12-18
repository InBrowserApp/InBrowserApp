import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "badge-percent",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "npv-calculator",
    "cagr-calculator",
    "compound-interest-calculator",
  ],
  tags: [
    "IRR calculator",
    "internal rate of return",
    "periodic cash flows",
    "discount rate",
    "net present value",
    "investment return",
    "capital budgeting",
    "project finance",
  ],
})
