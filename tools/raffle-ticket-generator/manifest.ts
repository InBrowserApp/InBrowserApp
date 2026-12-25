import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "ticket",
  relatedTools: [
    "random-number-generator",
    "place-card-maker",
    "business-card-maker",
    "bulk-barcode-label-generator",
  ],
  tags: [
    "raffle ticket generator",
    "printable raffle tickets",
    "numbered tickets",
    "ticket stubs",
    "prize draw",
    "sequential numbers",
    "A4",
    "US Letter",
    "PDF",
  ],
})
