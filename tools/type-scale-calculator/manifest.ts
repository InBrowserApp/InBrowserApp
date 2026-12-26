import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "a-large-small",
  relatedGroups: ["css-sizing"],
  relatedTools: [
    "px-rem-em-converter",
    "css-clamp-calculator",
    "color-contrast-checker",
    "local-font-book",
  ],
  tags: [
    "type scale calculator",
    "typography scale generator",
    "modular scale",
    "font size",
    "CSS variables",
    "rem",
    "px",
    "heading sizes",
  ],
})
