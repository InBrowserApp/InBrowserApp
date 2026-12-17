import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "mouse-pointer-click",
  relatedGroups: ["css-effects"],
  relatedTools: [
    "color-contrast-checker",
    "css-border-radius-generator",
    "css-box-shadow-generator",
  ],
  tags: [
    "CSS button generator",
    "HTML button",
    "button styles",
    "hover",
    "focus-visible",
    "border radius",
    "padding",
    "text contrast",
    "CSS editor",
  ],
})
