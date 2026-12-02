// Shared WebAssembly memory requires COOP/COEP headers on these documents.
export function isIsolatedToolPath(pathname: string) {
  return /^\/(?:[\w-]+\/)?tools\/(?:(?:ppt|odt|rtf)-to-pdf|doc-to-docx|ppt-to-pptx|odt-docx)-converter\/$/.test(
    pathname
  )
}
