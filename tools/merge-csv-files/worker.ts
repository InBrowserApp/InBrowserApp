import { mergeTables, readTable, type Problem } from "./core/merge"

export type Request = { files: File[]; includeSource: boolean }
export type Reply = {
  files: (number | Problem)[]
  merged?: ReturnType<typeof mergeTables>
}

async function merge(data: Request): Promise<Reply> {
  const tables = []
  const files: Reply["files"] = []
  for (const file of data.files) {
    const result = await readTable(file)
    if ("kind" in result) {
      files.push(result)
    } else {
      tables.push(result)
      files.push(result.rows.length)
    }
  }
  const merged =
    tables.length >= 2 && tables.length === files.length
      ? mergeTables(tables, data.includeSource)
      : undefined
  return { files, merged }
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  const reply = await merge(data).catch(() => "failed" as const)
  self.postMessage(reply)
}
