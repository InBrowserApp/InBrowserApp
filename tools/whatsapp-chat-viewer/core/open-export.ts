import { openZipArchive } from "@workspace/archive/zip"

import { readTranscript } from "./transcript"
import type { DateOrder } from "./transcript"

type ImportError = "noTranscript" | "unrecognized"

async function openExport(file: File, order: DateOrder, maxBytes = Infinity) {
  if (!/\.zip$/iu.test(file.name) && file.type !== "application/zip") {
    if (file.size > maxBytes) throw new RangeError()
    const chat = readTranscript(await file.text(), order)
    return chat.messages.length ? chat : ("unrecognized" satisfies ImportError)
  }

  const archive = await openZipArchive(file)
  try {
    const transcripts = archive.entries.filter(
      ({ kind, path, extension }) =>
        kind === "file" &&
        extension === "txt" &&
        !path.startsWith("__MACOSX/") &&
        !path.split("/").at(-1)!.startsWith("._")
    )
    if (!transcripts.length) return "noTranscript" satisfies ImportError
    const chatFile = transcripts.find(({ path }) =>
      /(?:^|\/)_chat\.txt$/iu.test(path)
    )
    for (const { path, size } of chatFile ? [chatFile] : transcripts) {
      if (size > maxBytes) throw new RangeError()
      const chat = readTranscript(
        await (await archive.readEntry(path)).text(),
        order
      )
      if (chat.messages.length) return chat
    }
    return "unrecognized" satisfies ImportError
  } finally {
    await archive.dispose()
  }
}

export { openExport }
