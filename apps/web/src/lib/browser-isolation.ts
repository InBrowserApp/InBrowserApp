// Shared WebAssembly memory requires COOP/COEP headers on these documents.
export function isIsolatedToolPath(pathname: string) {
  return /^\/(?:[\w-]+\/)?tools\/(?:odp-viewer|(?:(?:ppt|odt|rtf)-to-pdf|doc-to-docx|ppt-to-pptx|odt-docx|rtf-to-docx)-converter)\/$/.test(
    pathname
  )
}
