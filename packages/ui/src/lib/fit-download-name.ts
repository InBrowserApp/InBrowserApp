const encoder = new TextEncoder()
const decoder = new TextDecoder("utf-8", { ignoreBOM: true })

export function fitDownloadName(name: string, reservedBytes = 0) {
  const flatName = name.replace(/[/\\]/g, "_")
  const maxBytes = 255 - reservedBytes
  if (encoder.encode(flatName).length <= maxBytes) return flatName

  const dot = flatName.lastIndexOf(".")
  const suffix = dot > 0 ? flatName.slice(dot) : ""
  const suffixBytes = encoder.encode(suffix).length
  const extension = suffixBytes <= 32 ? suffix : ""
  const prefix = new Uint8Array(maxBytes - (extension ? suffixBytes : 0))
  const { written } = encoder.encodeInto(flatName, prefix)
  const stem = decoder.decode(prefix.subarray(0, written)).replace(/[. ]+$/, "")
  return (stem || "_") + extension
}
