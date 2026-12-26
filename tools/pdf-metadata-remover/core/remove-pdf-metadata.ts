import { PDFName } from "pdf-lib"
import { loadPdf, savePdf } from "@workspace/pdf-rewrite"
export async function removePdfMetadata(input: Uint8Array) {
  const pdf = await loadPdf(input)
  delete pdf.context.trailerInfo.Info
  delete pdf.context.trailerInfo.ID
  pdf.catalog.delete(PDFName.of("Metadata"))
  return savePdf(pdf)
}
