import { plugins, type CSL } from "@citation-js/core"
import "@citation-js/plugin-ris"

import { readRisRecords } from "@workspace/record-csv/ris"

export function parseRis(text: string): CSL[] {
  return readRisRecords(text).map((fields, index) => {
    const type = fields.TY.toUpperCase()
    fields.TY = type === "JOURN" ? "JOUR" : type
    const entry = plugins.input.data(fields, "@ris/record")
    const reference = entry.type
      ? entry
      : plugins.input.data({ ...fields, TY: "GEN" }, "@ris/record")
    return { ...reference, id: reference.id ?? `ris-${index + 1}` }
  })
}

export function formatRis(entries: CSL[]) {
  // Use the plugin's field mapping without its fixed-width wrapping, which can split URLs.
  const records = plugins.output.format("ris", entries, { format: "object" })
  return (
    records
      .map(({ TY, ...fields }) =>
        [
          `TY  - ${TY ?? "GEN"}`,
          ...Object.entries(fields).flatMap(([key, values]) =>
            [values]
              .flat()
              .map((value) => `${key}  - ${value.replace(/\r\n?|\n/g, " ")}`)
          ),
          "ER  -",
        ].join("\r\n")
      )
      .join("\r\n\r\n") + "\r\n"
  )
}
