import { failure } from "@workspace/email"
import { indexMbox, readMboxMessage } from "@workspace/email/mbox"
import type {
  ArchiveConversation,
  ArchiveReply,
  ArchiveRequest,
} from "@workspace/email/archive"
import { exportConversation, findConversations } from "./conversations"

let archive: {
  file: File
  entries: Awaited<ReturnType<typeof indexMbox>>
  conversations: ReturnType<typeof findConversations>
}

self.onmessage = async ({ data }: MessageEvent<ArchiveRequest>) => {
  let reply: ArchiveReply
  if ("file" in data) {
    try {
      const entries = await indexMbox(data.file, { threadHeaders: true })
      archive = {
        file: data.file,
        entries,
        conversations: findConversations(entries),
      }
      reply = {
        messages: entries.map(({ subject, from, to, date }) => ({
          subject,
          from,
          to,
          date,
        })),
      }
    } catch (error) {
      reply = { error: failure(error) }
    }
  } else {
    let conversation: ArchiveConversation | undefined
    try {
      const group = archive.conversations[data.id]
      if (group)
        conversation = exportConversation(archive.file, archive.entries, group)
      const email = await readMboxMessage(
        archive.file,
        archive.entries[data.id]!
      )
      reply = { id: data.id, email, conversation }
    } catch (error) {
      reply = { id: data.id, error: failure(error), conversation }
    }
  }
  self.postMessage(reply)
}
