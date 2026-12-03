import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "disc",
  tags: [
    "iso",
    "isz",
    "disc image",
    "iso 9660",
    "udf",
    "virtual drive",
    "extract",
  ],
  relatedGroups: ["optical-disc-images"],
  relatedTools: [
    "isz-to-iso-converter",
    "floppy-disk-image-viewer",
    "archive-viewer",
    "file-checksum-verifier",
  ],
})
