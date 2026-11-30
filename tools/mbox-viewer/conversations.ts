import type { indexMbox } from "@workspace/email/mbox"
import type { ArchiveConversation } from "@workspace/email/archive"

type Entry = Awaited<ReturnType<typeof indexMbox>>[number]

export function findConversations(entries: Entry[]) {
  const parents = entries.map((_, index) => index)
  const seen = new Map<string, number>()

  function root(index: number) {
    while (index !== parents[index]) {
      parents[index] = parents[parents[index]!]!
      index = parents[index]!
    }
    return index
  }

  for (const [index, entry] of entries.entries()) {
    const ids = entry.messageId
      ? [entry.messageId, ...(entry.replyIds ?? [])]
      : (entry.replyIds ?? [])
    for (const id of ids) {
      const related = seen.get(id)
      if (related === undefined) seen.set(id, index)
      else {
        const currentRoot = root(index)
        const relatedRoot = root(related)
        parents[Math.max(currentRoot, relatedRoot)] = Math.min(
          currentRoot,
          relatedRoot
        )
      }
    }
  }

  const groups = new Map<number, number[]>()
  for (const index of entries.keys()) {
    const first = root(index)
    if (first === index) continue
    const group = groups.get(first)
    if (group) group.push(index)
    else groups.set(first, [first, index])
  }

  const conversations: (number[] | undefined)[] = Array(entries.length)
  for (const group of groups.values()) {
    const firstId = entries[group[0]!]!.messageId
    if (
      !firstId ||
      group.some((index) => entries[index]!.messageId !== firstId)
    ) {
      for (const index of group) conversations[index] = group
    }
  }
  return conversations
}

export function exportConversation(
  file: File,
  entries: Entry[],
  conversation: number[]
): ArchiveConversation {
  const name = file.name.replace(/\.mbox$/i, "") || "mailbox"
  const parts = conversation.map((index) => {
    const { recordStart, recordEnd } = entries[index]!
    return file.slice(recordStart, recordEnd)
  })
  return {
    file: new File(parts, `${name}-conversation-${conversation[0]! + 1}.mbox`, {
      type: "application/mbox",
    }),
    count: conversation.length,
  }
}
