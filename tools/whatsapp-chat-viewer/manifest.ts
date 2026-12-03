import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "messages-square",
  tags: ["whatsapp", "chat", "transcript", "export", "txt", "zip", "pdf"],
  relatedGroups: ["chat-transcripts"],
  relatedTools: ["archive-viewer", "email-viewer"],
})
