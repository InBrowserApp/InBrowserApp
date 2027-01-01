import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["text"],
  icon: "file-text",
  relatedTools: [
    "markdown-previewer",
    "html-to-markdown-converter",
    "markdown-local-link-checker",
    "archive-viewer",
  ],
  tags: [
    "WordPress to Markdown",
    "WordPress export",
    "WXR",
    "XML to Markdown",
    "blog migration",
    "Obsidian",
    "static site",
    "YAML front matter",
    "Gutenberg",
  ],
})
