import { decodeHTMLStrict } from "entities"
import { marked, type MarkedToken, type Token } from "marked"

function escapeText(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

function fence(text: string) {
  return "```\n" + text.replace(/`(?=``)/g, "`\u200b") + "\n```"
}

type Mode = "normal" | "heading" | "plain"

export function convert(source: string) {
  // Marked fills every short table row to the header width before tokenizing.
  const lines = source.split(/\r\n?|\n/)
  if (
    lines.some(
      (line) => line.split(/\|[ \t]*:?-/).length * lines.length > 500_000
    )
  ) {
    throw new RangeError("Table too large")
  }
  // Reference links can repeat a single large URL thousands of times.
  let remaining = 500_000
  function render(
    tokens: Token[],
    separator = "",
    mode: Mode = "normal"
  ): string {
    return tokens
      .map((token) => format(token as MarkedToken, mode))
      .filter(Boolean)
      .join(separator)
  }

  function format(token: MarkedToken, mode: Mode): string {
    switch (token.type) {
      case "text":
        return token.tokens
          ? render(token.tokens)
          : escapeText(decodeHTMLStrict(token.text))
      case "escape":
      case "html":
        return escapeText(token.text)
      case "br":
        return "\n"
      case "hr":
        return "———"
      case "paragraph":
        return render(token.tokens)
      case "heading":
      case "strong":
      case "em":
      case "del": {
        const mark =
          token.type === "em" ? "_" : token.type === "del" ? "~" : "*"
        const content = render(
          token.tokens,
          "",
          token.type === "heading" ? "heading" : mode
        )
        return mode !== "normal" || !content ? content : mark + content + mark
      }
      case "codespan":
        return mode !== "normal"
          ? escapeText(token.text)
          : "`" + escapeText(token.text) + "`"
      case "code":
        return fence(escapeText(token.text))
      case "blockquote":
        return render(token.tokens, "\n\n").replace(/^/gm, "> ")
      case "list":
        return token.items
          .map((item, i) => {
            const prefix = item.task
              ? item.checked
                ? "☑"
                : "☐"
              : token.ordered
                ? Number(token.start) + i + "."
                : "•"
            return (
              prefix + " " + render(item.tokens, "\n").replaceAll("\n", "\n  ")
            )
          })
          .join("\n")
      case "table":
        return fence(
          [token.header, ...token.rows]
            .map((row) =>
              row.map((cell) => render(cell.tokens, "", "plain")).join("\t")
            )
            .join("\n")
        )
      case "image":
      case "link": {
        const auto = token.type === "link" && token.autolink
        const label = auto
          ? escapeText(token.text)
          : render(token.tokens, "", "plain")
        if (mode === "plain" && label && !auto) return label
        remaining -= token.href.length
        if (remaining < 0) throw new RangeError("Expanded links too long")
        const url = auto ? token.href : decodeHTMLStrict(token.href)
        let target: URL
        try {
          target = new URL(url, "https://example.invalid")
        } catch {
          return auto ? "" : label
        }
        // Don't copy credentials hidden in a Markdown destination into a notification.
        if (target.username || target.password) {
          if (!auto && label) return label
          target.username = target.password = ""
          return escapeText(
            url.startsWith("//")
              ? target.href.slice(target.protocol.length)
              : target.href
          )
        }
        if (mode === "plain" || !/^(?:https?:\/\/|mailto:)[^\s]/i.test(url))
          return label || escapeText(url)
        const href = escapeText(url.replace(/[\s|<>]/g, encodeURIComponent))
        if (!label || label === href || href === "mailto:" + label)
          return "<" + href + ">"
        return "<" + href + "|" + label.replace(/[\r\n]+/g, " ") + ">"
      }
      default:
        return ""
    }
  }
  return render(marked.lexer(source), "\n\n").trim()
}
