import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "workflow",
  tags: [
    "modbus",
    "rtu",
    "serial",
    "rs-485",
    "frame decoder",
    "crc",
    "register",
    "coil",
    "hex",
    "log",
  ],
  relatedGroups: ["serial-protocol-analysis"],
  relatedTools: ["crc-checksum-calculator", "text-log-viewer"],
})
