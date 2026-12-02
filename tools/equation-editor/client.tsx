import { useEffect, useId, useRef, useState } from "react"
import type { MathfieldElement } from "mathlive"
import "mathlive/fonts.css"

import { ToolSurface } from "@workspace/ui/components/tool/tool-surface"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  BookOpen,
  ChevronDown,
  Code,
  Redo2,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"

import { examples, structures, symbols, unwrapMath } from "./notation"
import type { Messages } from "./notation"
import { OutputActions } from "./output-actions"

export default function Client({
  messages: m,
  lang,
}: {
  messages: Omit<Messages, "guide">
  lang: string
}) {
  const host = useRef<HTMLDivElement>(null)
  const field = useRef<MathfieldElement>(null)
  const sourceId = useId()
  const equationId = useId()
  const [ready, setReady] = useState(false)
  const [loadFailed, setLoadFailed] = useState(false)
  const [sourceOpen, setSourceOpen] = useState(false)
  const [source, setSource] = useState("")
  const [undo, setUndo] = useState(false)
  const [redo, setRedo] = useState(false)

  useEffect(() => {
    let active = true
    let editor: MathfieldElement | undefined

    async function setup() {
      try {
        const { MathfieldElement } = await import("mathlive")
        if (!active || !host.current) return

        // Vite bundles the local font CSS above. Avoid a second font request
        // relative to the dynamically imported editor chunk.
        MathfieldElement.fontsDirectory = null
        MathfieldElement.soundsDirectory = null
        MathfieldElement.locale = lang
        editor = new MathfieldElement()
        editor.mathVirtualKeyboardPolicy = "auto"
        editor.setAttribute("dir", "ltr")
        editor.setAttribute("aria-labelledby", equationId)
        editor.addEventListener("input", read)
        editor.addEventListener("undo-state-change", readHistory)
        host.current.append(editor)
        field.current = editor
        setReady(true)
      } catch {
        if (active) setLoadFailed(true)
      }
    }

    function readHistory() {
      if (!editor) return
      setUndo(editor.canUndo())
      setRedo(editor.canRedo())
    }

    function read() {
      if (!editor) return
      setSource(editor.getValue("latex-without-placeholders"))
      readHistory()
    }

    void setup()
    return () => {
      active = false
      editor?.removeEventListener("input", read)
      editor?.removeEventListener("undo-state-change", readHistory)
      editor?.remove()
      field.current = null
    }
  }, [equationId, lang])

  function insert(latex: string, replaceAll = false) {
    const editor = field.current
    if (!editor) return
    editor.focus()
    editor.insert(latex, {
      format: "latex",
      insertionMode: replaceAll ? "replaceAll" : "replaceSelection",
      selectionMode: replaceAll ? "after" : "placeholder",
    })
  }

  function editSource(value: string) {
    const editor = field.current
    if (!editor) return
    const latex = unwrapMath(value)
    if (latex) {
      editor.insert(latex, {
        format: "latex",
        mode: "math",
        insertionMode: "replaceAll",
        selectionMode: "after",
        silenceNotifications: true,
      })
    } else {
      editor.executeCommand("deleteAll")
    }
    setSource(value)
    setUndo(editor.canUndo())
    setRedo(editor.canRedo())
  }

  function history(command: "undo" | "redo") {
    field.current?.focus()
    field.current?.executeCommand(command)
  }

  return (
    <ToolSurface className="min-w-0 overflow-hidden !p-0">
      <div
        role="group"
        aria-label={m.structures}
        className="flex flex-wrap items-center gap-1 border-b border-border/70 bg-muted/35 px-3 py-2.5 sm:px-5"
      >
        {structures.map(([key, glyph, latex]) => (
          <Button
            key={key}
            type="button"
            variant="outline"
            size="icon-lg"
            className="font-serif text-base"
            disabled={!ready}
            title={m[key]}
            aria-label={m[key]}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => insert(latex)}
          >
            <span aria-hidden="true">{glyph}</span>
          </Button>
        ))}
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="lg" disabled={!ready}>
              <span aria-hidden="true" className="font-serif text-base">
                α
              </span>
              {m.symbols}
              <ChevronDown data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="grid w-52 grid-cols-4"
            onCloseAutoFocus={(event) => {
              if (field.current?.hasFocus()) event.preventDefault()
            }}
          >
            {symbols.map(([glyph, latex]) => (
              <DropdownMenuItem
                key={latex}
                className="justify-center font-serif text-lg"
                onSelect={() => insert(latex)}
              >
                {glyph}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button
              className="sm:ms-auto"
              variant="ghost"
              size="lg"
              disabled={!ready}
            >
              <BookOpen data-icon="inline-start" />
              {m.examples}
              <ChevronDown data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-max max-w-[80vw]"
            onCloseAutoFocus={(event) => {
              if (field.current?.hasFocus()) event.preventDefault()
            }}
          >
            {examples.map(([key, latex]) => (
              <DropdownMenuItem key={key} onSelect={() => insert(latex, true)}>
                {m[key]}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="space-y-3.5 px-3 py-3.5 sm:px-5 sm:py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={equationId} className="text-sm font-semibold">
            {m.equation}
          </h2>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              disabled={!undo}
              title={m.undo}
              aria-label={m.undo}
              onClick={() => history("undo")}
            >
              <Undo2 />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              disabled={!redo}
              title={m.redo}
              aria-label={m.redo}
              onClick={() => history("redo")}
            >
              <Redo2 />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              disabled={!ready || !source}
              title={m.clear}
              aria-label={m.clear}
              onClick={() => {
                field.current?.focus()
                field.current?.executeCommand("deleteAll")
              }}
            >
              <Trash2 />
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-background focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30">
          <div ref={host} className="equation-field min-h-36 min-w-0" />
          {!ready && (
            <p
              role="status"
              className="-mt-36 flex min-h-36 items-center px-4 text-sm text-muted-foreground"
            >
              {loadFailed ? m.loadError : m.loading}
            </p>
          )}
        </div>

        <Button
          variant="ghost"
          size="sm"
          disabled={!ready}
          aria-expanded={sourceOpen}
          aria-controls={sourceId}
          onClick={() => setSourceOpen(!sourceOpen)}
        >
          <Code data-icon="inline-start" />
          {m.source}
          <ChevronDown
            data-icon="inline-end"
            className={sourceOpen ? "rotate-180" : undefined}
          />
        </Button>
        <div id={sourceId} hidden={!sourceOpen}>
          <Textarea
            aria-label={m.source}
            dir="ltr"
            spellCheck={false}
            className="min-h-24 font-mono"
            value={source}
            onChange={(event) => editSource(event.target.value)}
          />
        </div>
      </div>

      <OutputActions latex={unwrapMath(source)} messages={m} ready={ready} />
    </ToolSurface>
  )
}
