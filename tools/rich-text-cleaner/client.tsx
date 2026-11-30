import { useRef, useState, type ClipboardEvent } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Check, Copy, FileText, Trash2 } from "@workspace/ui/icons"
import { cleanHtml, textAsHtml } from "./core/clean-html"
import type { Messages } from "./types"

function insertAtSelection(editor: HTMLDivElement, fragment: DocumentFragment) {
  const selection = window.getSelection()
  const range = selection?.rangeCount
    ? selection.getRangeAt(0)
    : document.createRange()

  if (!editor.contains(range.commonAncestorContainer)) {
    range.selectNodeContents(editor)
    range.collapse(false)
  }

  const end = fragment.lastChild!
  range.deleteContents()
  range.insertNode(fragment)
  range.setStartAfter(end)
  range.collapse(true)
  selection?.removeAllRanges()
  selection?.addRange(range)
}

export default function RichTextCleaner({
  messages,
}: Readonly<{ messages: Messages }>) {
  const editor = useRef<HTMLDivElement>(null)
  const [plainText, setPlainText] = useState("")
  const [status, setStatus] = useState<
    "idle" | "copied" | "richFailed" | "noText"
  >("idle")
  const hasText = plainText.trim().length > 0

  function updateResult(element: HTMLDivElement) {
    setPlainText(element.innerText)
    setStatus("idle")
  }

  function paste(event: ClipboardEvent<HTMLDivElement>) {
    event.preventDefault()
    const html = event.clipboardData.getData("text/html")
    const template = document.createElement("template")
    template.innerHTML = html ? cleanHtml(html) : ""
    if (!template.content.textContent) {
      template.innerHTML = textAsHtml(event.clipboardData.getData("text/plain"))
    }
    if (!template.content.hasChildNodes()) {
      setStatus("noText")
      return
    }

    const element = event.currentTarget
    // The native editing command keeps undo history and normalizes pasted blocks.
    if (
      document.activeElement !== element ||
      !document.execCommand?.("insertHTML", false, template.innerHTML)
    ) {
      insertAtSelection(element, template.content)
    }
    updateResult(element)
  }

  function replaceText(html: string) {
    const element = editor.current!
    element.innerHTML = html
    element.focus()
    updateResult(element)
  }

  function loadExample() {
    replaceText(
      `<h2>${textAsHtml(messages.exampleTitle)}</h2><ul>` +
        `<li><strong>${textAsHtml(messages.exampleFirst)}</strong></li>` +
        `<li>${textAsHtml(messages.exampleSecond)}</li></ul>`
    )
  }

  async function copyRichText() {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([cleanHtml(editor.current!.innerHTML)], {
            type: "text/html",
          }),
          "text/plain": new Blob([plainText], { type: "text/plain" }),
        }),
      ])
      setStatus("copied")
    } catch {
      setStatus("richFailed")
    }
  }

  const editorAction = hasText
    ? { Icon: Trash2, label: messages.clear, run: () => replaceText("") }
    : { Icon: FileText, label: messages.example, run: loadExample }

  return (
    <Card>
      <CardHeader className="items-center">
        <CardTitle>{messages.editor}</CardTitle>
        <CardAction>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={editorAction.run}
          >
            <editorAction.Icon data-icon="inline-start" aria-hidden="true" />
            {editorAction.label}
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div
          ref={editor}
          role="textbox"
          aria-label={messages.editor}
          aria-multiline="true"
          aria-placeholder={messages.placeholder}
          data-placeholder={messages.placeholder}
          contentEditable
          tabIndex={0}
          dir="auto"
          onInput={(event) => updateResult(event.currentTarget)}
          onPaste={paste}
          onDrop={(event) => event.preventDefault()}
          className="max-h-[60vh] min-h-44 overflow-auto rounded-lg border border-input p-3 text-base leading-7 wrap-break-word outline-none empty:before:text-muted-foreground empty:before:content-[attr(data-placeholder)] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&_a]:underline [&_blockquote]:border-s-2 [&_blockquote]:ps-4 [&_h1]:text-xl [&_h1,&_h2,&_h3,&_h4,&_h5,&_h6]:font-semibold [&_h2]:text-lg [&_ol]:list-decimal [&_ol,&_ul]:ps-6 [&_p+p]:mt-2 [&_pre]:overflow-auto [&_pre]:whitespace-pre-wrap [&_table]:border-collapse [&_td,&_th]:border [&_td,&_th]:px-2 [&_td,&_th]:py-1 [&_ul]:list-disc"
        />
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            disabled={!hasText}
            onClick={() => void copyRichText()}
          >
            {status === "copied" ? (
              <Check data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Copy data-icon="inline-start" aria-hidden="true" />
            )}
            <span aria-live="polite">
              {status === "copied" ? messages.copied : messages.copyRich}
            </span>
          </Button>
          <ToolCopyButton
            value={plainText}
            disabled={!hasText}
            copyLabel={messages.copyPlain}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
          />
        </div>
        {(status === "richFailed" || status === "noText") && (
          <p role="status" className="text-sm text-muted-foreground">
            {messages[status]}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
