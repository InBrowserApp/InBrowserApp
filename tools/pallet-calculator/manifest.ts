import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "layers",
  tags: [
    "pallet calculator",
    "boxes per pallet",
    "cartons per layer",
    "pallet loading",
    "pallet pattern",
    "palletization",
    "pallet layout",
    "freight",
  ],
  relatedTools: [
    "cbm-calculator",
    "dimensional-weight-calculator",
    "volume-calculator",
    "unit-converter",
  ],
})
