import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "phone",
  relatedTools: ["morse-code-converter", "ipa-keyboard", "case-converter"],
  tags: [
    "NATO phonetic alphabet",
    "spelling alphabet",
    "ICAO alphabet",
    "radio alphabet",
    "military alphabet",
    "Alpha Bravo Charlie",
    "Alfa Bravo Charlie",
    "phonetic alphabet translator",
    "call sign",
    "code words",
  ],
})
