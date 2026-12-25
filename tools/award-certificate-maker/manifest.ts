import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "award",
  tags: [
    "certificate maker",
    "award certificate",
    "certificate of appreciation",
    "certificate of participation",
    "certificate of completion",
    "bulk certificates",
    "printable awards",
    "PDF",
  ],
  relatedTools: [
    "word-template-filler",
    "place-card-maker",
    "pdf-splitter",
    "raffle-ticket-generator",
  ],
})
