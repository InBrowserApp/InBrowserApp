import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "network",
  relatedTools: [
    "printable-birthday-calendar",
    "age-difference-calculator",
    "photo-contact-sheet-generator",
    "printable-checklist-maker",
  ],
  tags: [
    "printable family tree",
    "family tree template",
    "family tree maker",
    "ancestor chart",
    "genealogy",
    "pedigree chart",
    "blank family tree",
    "3 generation",
    "4 generation",
    "PDF",
  ],
})
