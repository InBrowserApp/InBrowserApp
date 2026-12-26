import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "mail",
  tags: [
    "envelope printer",
    "print on envelopes",
    "address template",
    "return address",
    "DL",
    "C5",
    "C6",
    "US #10",
    "PDF",
  ],
  relatedTools: [
    "mailing-label-printer",
    "printer-test-page-generator",
    "business-card-maker",
  ],
})
