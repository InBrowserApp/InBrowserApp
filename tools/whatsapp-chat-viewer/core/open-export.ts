import {
  normalizeArchivePath,
  safeDownloadName,
  stripSuffix,
} from "@workspace/archive/path"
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

  const archive = await openZipArchive(file, "path", { checkCrc32: true })
  try {
    const transcripts = archive.entries.filter(
      ({ kind, path, extension }) =>
        kind === "file" &&
        extension === "txt" &&
        normalizeArchivePath(path) === path &&
        !path.startsWith("__MACOSX/") &&
        !safeDownloadName(path).startsWith("._")
    )
    if (!transcripts.length) return "noTranscript" satisfies ImportError
    // Match readEntry's last entry for each normalized path, including its size.
    const entries = [
      ...new Map(transcripts.map((entry) => [entry.path, entry])).values(),
    ]
    // A text attachment may itself contain chat-like timestamps. Prefer the
    // iPhone filename or Android export name before inspecting other text.
    const expected = stripSuffix(file.name, ".zip").toLowerCase() + ".txt"
    const chatFile =
      entries.find(
        ({ path }) => safeDownloadName(path).toLowerCase() === "_chat.txt"
      ) ??
      entries.find(({ path }) =>
        /^WhatsApp Chat with .+\.txt$/iu.test(safeDownloadName(path))
      ) ??
      entries.find(
        ({ path }) => safeDownloadName(path).toLowerCase() === expected
      )
    const candidates = chatFile ? [chatFile] : entries
    for (const { path, size } of candidates) {
      if (size > maxBytes) continue
      const chat = readTranscript(
        await (await archive.readEntry(path)).text(),
        order
      )
      if (chat.messages.length) return chat
    }
    if (candidates.some(({ size }) => size > maxBytes)) throw new RangeError()
    return "unrecognized" satisfies ImportError
  } finally {
    await archive.dispose()
  }
}

export { openExport }
