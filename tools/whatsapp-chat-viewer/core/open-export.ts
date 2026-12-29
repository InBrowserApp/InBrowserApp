import {
  normalizeArchivePath,
  safeDownloadName,
  stripSuffix,
} from "@workspace/archive/path"
import { openZipArchive } from "@workspace/archive/zip"

import { readTranscript } from "./transcript"
import type { DateOrder, Transcript } from "./transcript"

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
    const named = entries.filter(({ path }) =>
      /^(?:_chat|WhatsApp Chat with .+)\.txt$/iu.test(safeDownloadName(path))
    )
    const matches = entries.filter(
      ({ path }) => safeDownloadName(path).toLowerCase() === expected
    )
    if (matches.length > 1) throw new Error("Multiple WhatsApp transcripts")
    const exact = matches[0]
    const fallback = named.length ? named : entries
    const candidates = exact
      ? [exact, ...fallback.filter((e) => e !== exact)]
      : fallback
    let found: Transcript | undefined
    for (const entry of candidates) {
      const { path, size } = entry
      if (size > maxBytes) throw new RangeError()
      const chat = readTranscript(
        await (await archive.readEntry(path)).text(),
        order
      )
      if (!chat.messages.length) continue
      if (entry === exact) return chat
      if (found) throw new Error("Multiple WhatsApp transcripts")
      found = chat
    }
    if (found) return found
    return "unrecognized" satisfies ImportError
  } finally {
    await archive.dispose()
  }
}

export { openExport }
