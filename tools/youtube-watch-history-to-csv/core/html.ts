import { Tokenizer, TokenizerMode, type Token } from "parse5"
import type { Entry } from "./history"

// Takeout uses a primary content cell with video, optional channel and
// localized time on successive lines. Tokenize without constructing a DOM.
export function readHtml(source: string, append: (entry: Entry) => void) {
  let cell: Entry | undefined
  let depth = 0,
    line = 0,
    text = "",
    link: "title" | "channel" | undefined
  let ignore = false
  function characters(token: Token.CharacterToken) {
    if (!cell || ignore) return
    if (link) cell[link] += token.chars
    text += token.chars
  }
  const tokenizer: Tokenizer = new Tokenizer(
    {},
    {
      onStartTag({ tagName, attrs }) {
        if (tagName === "script" || tagName === "style") {
          tokenizer.state =
            tagName === "script"
              ? TokenizerMode.SCRIPT_DATA
              : TokenizerMode.RAWTEXT
          ignore = true
          return
        }
        if (tagName === "div") {
          if (cell) depth++
          else {
            const classes = attrs
              .find((a) => a.name === "class")
              ?.value.split(/\s+/)
            if (
              classes?.includes("content-cell") &&
              !classes.includes("mdl-typography--caption") &&
              !classes.includes("mdl-typography--text-right")
            ) {
              cell = {
                time: "",
                title: "",
                url: "",
                channel: "",
                channelUrl: "",
              }
              depth = 1
              line = 0
              text = ""
            }
          }
        }
        if (!cell) return
        if (tagName === "br") {
          line++
          text = ""
        } else if (tagName === "a") {
          const url = attrs.find((a) => a.name === "href")?.value ?? ""
          if (line === 0) {
            cell.url = url
            link = "title"
          } else {
            cell.channelUrl = url
            link = "channel"
          }
        }
      },
      onEndTag({ tagName }) {
        if (tagName === "script" || tagName === "style") ignore = false
        if (tagName === "a") link = undefined
        if (tagName === "div" && cell && --depth === 0) {
          if ((line > 0 && !cell.channelUrl) || line > 1)
            cell.time = text.trim()
          cell.title = cell.title.trim()
          cell.channel = cell.channel.trim()
          if (cell.url || cell.time || text.trim()) append(cell)
          cell = undefined
          link = undefined
        }
      },
      onCharacter: characters,
      onWhitespaceCharacter: characters,
      onComment() {},
      onDoctype() {},
      onNullCharacter() {},
      onEof() {
        if (cell) throw new Error("Incomplete history entry")
      },
    }
  )
  tokenizer.write(source, true)
}
