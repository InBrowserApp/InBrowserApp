import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["document"],
  icon: "columns-2",
  tags: [
    "Cornell notes template",
    "Cornell note taking",
    "Cornell paper",
    "printable study notes",
    "cue column",
    "lecture notes",
    "summary",
    "PDF",
  ],
  relatedTools: [
    "lined-paper-generator",
    "graph-paper-generator",
    "printable-flashcard-maker",
    "printable-weekly-schedule",
  ],
})
