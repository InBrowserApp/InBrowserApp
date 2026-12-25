import { writeCsv } from "@workspace/record-csv"

export function inventory(files: File[], language: string) {
  const collator = new Intl.Collator(language, { numeric: true })
  return files
    .map(({ name, size, lastModified, webkitRelativePath }) => ({
      name,
      path: webkitRelativePath
        ? webkitRelativePath.slice(webkitRelativePath.indexOf("/") + 1)
        : name,
      size,
      lastModified,
    }))
    .sort((a, b) => collator.compare(a.path, b.path))
}

export function exportCsv(
  rows: ReturnType<typeof inventory>,
  headers: string[]
) {
  return writeCsv(
    headers,
    rows.map(({ path, name, size, lastModified }) => [
      path,
      name,
      size,
      new Date(lastModified).toISOString(),
    ]),
    /^(?:[\t\r\n]|\s*[=+@\-＝＋＠－])/
  )
}
