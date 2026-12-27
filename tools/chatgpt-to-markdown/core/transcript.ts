type ObjectMap = Record<string, unknown>
export type Labels = { user: string; untitled: string }
export type Note = { title: string; file: File }

function record(value: unknown): value is ObjectMap {
  return !!value && typeof value === "object" && !Array.isArray(value)
}

export function conversations(raw: unknown): unknown[] {
  if (Array.isArray(raw)) return raw
  if (!record(raw)) return []
  if (Array.isArray(raw.conversations)) return raw.conversations
  return raw.mapping ? [raw] : []
}

function visible(message: unknown, user: string) {
  if (!record(message) || !record(message.author) || !record(message.content))
    return
  const { author, content, metadata, recipient, channel } = message
  if (author.role !== "user" && author.role !== "assistant") return
  if ((recipient && recipient !== "all") || (channel && channel !== "final"))
    return
  if (
    record(metadata) &&
    (metadata.is_visually_hidden_from_conversation ||
      metadata.is_thinking_preamble_message ||
      metadata.user_context_message_data)
  )
    return
  if (
    content.content_type !== "text" &&
    content.content_type !== "multimodal_text"
  )
    return
  if (!Array.isArray(content.parts)) return
  const text = content.parts
    .map((part: unknown) => {
      if (typeof part === "string") return part
      if (
        record(part) &&
        part.content_type === "text" &&
        typeof part.text === "string"
      )
        return part.text
      return ""
    })
    .join("")
  if (!text.trim()) return
  return "## " + (author.role === "user" ? user : "ChatGPT") + "\n\n" + text
}

// Follow parent links, since newer exports may omit children entirely.
export function transcript(chat: unknown, labels: Labels) {
  if (!record(chat) || !record(chat.mapping)) return
  const nodes = chat.mapping
  let cursor = chat.current_node
  let single = false
  if (typeof cursor !== "string" || !Object.hasOwn(nodes, cursor)) {
    const leaves = new Set(Object.keys(nodes))
    for (const node of Object.values(nodes)) {
      if (record(node) && typeof node.parent === "string")
        leaves.delete(node.parent)
    }
    if (leaves.size !== 1) return
    cursor = leaves.values().next().value
    single = true
  }
  const seen = new Set<string>()
  const lines: string[] = []
  while (cursor !== null) {
    if (
      typeof cursor !== "string" ||
      seen.has(cursor) ||
      !Object.hasOwn(nodes, cursor)
    )
      return
    seen.add(cursor)
    const node = nodes[cursor]
    if (!record(node)) return
    const text = visible(node.message, labels.user)
    if (text) lines.push(text)
    cursor = node.parent
  }
  if (!lines.length || (single && seen.size !== Object.keys(nodes).length))
    return
  const title =
    (typeof chat.title === "string" &&
      chat.title.replace(/\s+/gu, " ").trim()) ||
    labels.untitled
  return {
    title,
    text: "# " + title + "\n\n" + lines.reverse().join("\n\n") + "\n",
  }
}

export function note(
  chat: unknown,
  labels: Labels,
  number: number
): Note | undefined {
  const result = transcript(chat, labels)
  if (!result) return
  const { title, text } = result
  const stem = Array.from(title.slice(0, 150))
    .slice(0, 60)
    .join("")
    .replace(/[<>:"/\\|?*\p{Cc}\p{Bidi_Control}]/gu, "-")
  const name = String(number).padStart(4, "0") + "-" + stem + ".md"
  return {
    title,
    file: new File([text], name, { type: "text/markdown;charset=utf-8" }),
  }
}
