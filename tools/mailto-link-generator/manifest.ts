import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  icon: "mail",
  tags: [
    "mailto",
    "email link",
    "HTML email link",
    "contact link",
    "prefilled email",
    "cc",
    "bcc",
  ],
  relatedGroups: ["urls"],
  relatedTools: [
    "email-validator",
    "qr-code-generator",
    "url-component-encoder-decoder",
  ],
})
