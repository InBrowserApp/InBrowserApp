import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "network",
  secondaryCategories: ["time"],
  relatedGroups: ["time-calculations"],
  relatedTools: [
    "unit-converter",
    "time-adder",
    "timer",
    "file-splitter-joiner",
  ],
  icon: "download",
  tags: [
    "download time",
    "upload time",
    "file transfer time",
    "internet speed",
    "bandwidth",
    "Mbps to MB/s",
    "gigabytes",
    "data transfer",
  ],
})
