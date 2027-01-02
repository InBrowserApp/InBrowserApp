import { chatMarkdownName } from "@workspace/ui/lib/chat-markdown-name"

type Data = Record<string, unknown>
type Node = { parent: unknown; message: unknown }
export type Labels = { user: string; untitled: string }
export type Note = { title: string; file: File }

function record(value: unknown): value is Data {
  return !!value && typeof value === "object" && !Array.isArray(value)
}

function id(value: unknown) {
  if (typeof value === "string" && value) return value
  return Number.isSafeInteger(value) ? String(value) : undefined
}

// A selected branch can coexist with alternate replies. Without a selection,
// require the walk to cover every node so no guessing or branch mixing occurs.
function path(nodes: Map<string, Node>, selected: unknown) {
  let cursor = id(selected)
  if (selected == null) {
    const leaves = new Set(nodes.keys())
    for (const node of nodes.values()) {
      const parent = id(node.parent)
      if (parent) leaves.delete(parent)
    }
    if (leaves.size !== 1) return
    cursor = leaves.values().next().value
  }
  const chain: unknown[] = []
  while (cursor) {
    const node = nodes.get(cursor)
    if (!node) return
    nodes.delete(cursor)
    chain.push(node.message)
    if (node.parent === null) {
      if (selected == null && nodes.size) return
      return chain.reverse()
    }
    cursor = id(node.parent)
  }
  return undefined
}

function visible(message: unknown, user: string) {
  if (!record(message)) return []
  const role = record(message.author) ? message.author.role : message.role
  if (
    role != null &&
    !["USER", "ASSISTANT", "user", "assistant"].includes(String(role))
  )
    return []
  const { fragments, content, metadata } = message
  if (record(metadata) && metadata.is_visually_hidden_from_conversation)
    return []
  if (Array.isArray(fragments)) {
    const lines: string[] = []
    for (const part of fragments) {
      if (
        !record(part) ||
        typeof part.content !== "string" ||
        !part.content.trim()
      )
        continue
      if (part.type === "REQUEST")
        lines.push("## " + user + "\n\n" + part.content)
      if (part.type === "RESPONSE" || part.type === "TEMPLATE_RESPONSE")
        lines.push("## DeepSeek\n\n" + part.content)
    }
    return lines
  }
  // Some classic exports use role + plain content instead of fragments.
  if (!role) return []
  const text =
    typeof content === "string"
      ? content
      : record(content) && Array.isArray(content.parts)
        ? content.parts.filter((v) => typeof v === "string").join("")
        : ""
  return text.trim()
    ? [
        "## " +
          (role === "user" || role === "USER" ? user : "DeepSeek") +
          "\n\n" +
          text,
      ]
    : []
}

export function note(
  chat: unknown,
  labels: Labels,
  number: number
): Note | undefined {
  if (!record(chat)) return
  const nodes = new Map<string, Node>()
  let selected: unknown
  if (Array.isArray(chat.messages)) {
    selected = chat.current_message_id
    for (const message of chat.messages) {
      if (!record(message)) return
      const key = id(message.id)
      if (!key || nodes.has(key)) return
      nodes.set(key, { parent: message.parent_id, message })
    }
  } else if (record(chat.mapping)) {
    selected = chat.current_node
    for (const [key, node] of Object.entries(chat.mapping)) {
      if (!record(node)) return
      nodes.set(key, { parent: node.parent, message: node.message })
    }
  } else return
  const chain = path(nodes, selected)
  if (
    !chain?.some(
      (m) =>
        record(m) &&
        (Array.isArray(m.fragments) ||
          "reasoning_content" in m ||
          (typeof m.model === "string" && /^deepseek/i.test(m.model)))
    )
  )
    return
  const parts = chain.flatMap((m) => visible(m, labels.user))
  if (!parts.length) return
  const title =
    (typeof chat.title === "string" &&
      chat.title
        .replace(/\p{Bidi_Control}/gu, "")
        .replace(/\s+/gu, " ")
        .trim()) ||
    labels.untitled
  const file = new File(
    ["# " + title + "\n\n" + parts.join("\n\n") + "\n"],
    chatMarkdownName(title, number),
    { type: "text/markdown;charset=utf-8" }
  )
  return { title, file }
}
