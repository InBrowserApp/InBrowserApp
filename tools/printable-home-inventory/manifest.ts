import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "house",
  tags: [
    "printable home inventory",
    "household inventory list",
    "personal property checklist",
    "home contents insurance",
    "room by room",
    "PDF",
  ],
  relatedTools: [
    "printable-checklist-maker",
    "photo-contact-sheet-generator",
    "printable-vehicle-maintenance-log",
  ],
})
