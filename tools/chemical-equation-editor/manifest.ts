import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "flask-conical",
  tags: [
    "chemistry",
    "chemical-formula",
    "chemical-equation",
    "reaction",
    "mhchem",
    "latex",
    "svg",
  ],
  relatedGroups: ["math-notation", "chemistry"],
  relatedTools: ["latex-previewer", "svg-to-image-converter"],
})
