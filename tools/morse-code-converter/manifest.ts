import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-encoding"],
  relatedTools: ["text-encoding-converter"],
  icon: "file-text",
  tags: [
    "morse",
    "morse code",
    "text converter",
    "encoder",
    "decoder",
    "audio",
  ],
})
