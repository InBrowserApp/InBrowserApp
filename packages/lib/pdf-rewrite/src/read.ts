import createQpdfModule from "@jspawn/qpdf-wasm/qpdf.js"
import qpdfWasmUrl from "@jspawn/qpdf-wasm/qpdf.wasm?url"
const inputPath = "/working/input.pdf"
const outputPath = "/output.pdf"

export async function readActivePdf(file: File) {
  let diagnostics = ""
  const qpdf = await createQpdfModule({
    locateFile: () => qpdfWasmUrl,
    stderr(character) {
      diagnostics += String.fromCharCode(character)
    },
  })
  qpdf.FS.mkdir("/working")
  qpdf.FS.mount(
    qpdf.WORKERFS,
    { blobs: [{ data: file, name: "input.pdf" }] },
    "/working"
  )

  const encryptionStatus = await qpdf.callMain(["--is-encrypted", inputPath])
  // The bundled QPDF 11 build can report an invalid password with exit code 2.
  if (
    encryptionStatus === 0 ||
    diagnostics.includes(`${inputPath}: invalid password`)
  ) {
    return "encryptedPdf" as const
  }

  // Resolve the active cross-reference table before loading with pdf-lib.
  // It otherwise reads objects freed by incremental saves as live objects.
  const status = await qpdf.callMain([
    "--suppress-recovery",
    "--warning-exit-0",
    inputPath,
    outputPath,
  ])
  if (status !== 0) return "invalidPdf" as const

  return qpdf.FS.readFile(outputPath, { encoding: "binary" })
}
