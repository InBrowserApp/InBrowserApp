import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  secondaryCategories: ["math"],
  icon: "hard-drive",
  tags: [
    "RAID calculator",
    "RAID 0",
    "RAID 1",
    "RAID 5",
    "RAID 6",
    "RAID 10",
    "NAS",
    "disk array",
    "usable storage",
    "fault tolerance",
    "TB to TiB",
  ],
  relatedTools: [
    "download-time-calculator",
    "unit-converter",
    "file-checksum-verifier",
  ],
})
