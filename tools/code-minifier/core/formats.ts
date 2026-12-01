const configurations = {
  html: { extensions: ["html", "htm"], mime: "text/html" },
  css: { extensions: ["css"], mime: "text/css" },
  javascript: { extensions: ["js", "mjs", "cjs"], mime: "text/javascript" },
} satisfies Record<string, { extensions: [string, ...string[]]; mime: string }>

export type Format = keyof typeof configurations
export const formats = Object.keys(configurations) as Format[]
export const acceptedFiles = [
  ...formats.flatMap((format) =>
    configurations[format].extensions.map((value) => `.${value}`)
  ),
  ".txt",
].join(",")

function extensionOf(fileName = "") {
  return /\.([^.]+)$/.exec(fileName)?.[1]?.toLowerCase() ?? ""
}

export function formatForFile(fileName: string): Format | undefined {
  const extension = extensionOf(fileName)
  return formats.find((format) =>
    configurations[format].extensions.includes(extension)
  )
}

export function outputFile(format: Format, sourceName?: string) {
  const { extensions, mime } = configurations[format]
  const base =
    sourceName?.replace(/\.[^.]+$/, "").replace(/\.min$/i, "") || "code"
  const sourceExtension = extensionOf(sourceName)
  const extension = extensions.includes(sourceExtension)
    ? sourceExtension
    : extensions[0]
  return { name: `${base}.min.${extension}`, mime }
}

export function byteSizes(source: string, output: string) {
  const encoder = new TextEncoder()
  const original = encoder.encode(source).byteLength
  const minified = encoder.encode(output).byteLength
  return {
    original,
    minified,
    reduction: original ? (original - minified) / original : 0,
  }
}
