import { useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import {
  ChevronDown,
  Download,
  File,
  ImageIcon,
  Printer,
  Upload,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  blankPattern,
  examplePattern,
  parsePattern,
  type Pattern,
} from "./pattern"
import { printPattern } from "./print"
import type { Messages } from "./messages"

export function ProjectActions({
  pattern,
  messages,
  lang,
  title,
  onChange,
}: {
  pattern: Pattern
  messages: Messages
  lang: string
  title: string
  onChange: (pattern: Pattern) => void
}) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [error, setError] = useState("")
  const currentFile = useRef<File | undefined>(undefined)

  function replace(pattern: Pattern) {
    currentFile.current = undefined
    setError("")
    onChange(pattern)
  }

  async function openFile(file?: File) {
    if (!file) return
    currentFile.current = file
    setError("")
    try {
      const imported = parsePattern(await file.text())
      if (currentFile.current === file) replace(imported)
    } catch {
      if (currentFile.current === file) setError(messages.invalidProject)
    }
  }

  return (
    <div className="grid gap-2">
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label={messages.projectActions}
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" type="button">
              <File aria-hidden="true" />
              {messages.project}
              <ChevronDown aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem
              onSelect={() =>
                replace(
                  blankPattern(
                    pattern.mode,
                    pattern.width,
                    pattern.height,
                    pattern.inRound
                  )
                )
              }
            >
              <File aria-hidden="true" /> {messages.newChart}
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => replace(examplePattern(pattern.mode))}
            >
              <ImageIcon aria-hidden="true" /> {messages.example}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => fileInput.current?.click()}>
              <Upload aria-hidden="true" /> {messages.open}
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() =>
                downloadBlob(
                  new Blob([JSON.stringify(pattern)], {
                    type: "application/json",
                  }),
                  "knitting-crochet-chart.json"
                )
              }
            >
              <Download aria-hidden="true" /> {messages.save}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(event) => {
            void openFile(event.currentTarget.files?.[0])
            event.currentTarget.value = ""
          }}
        />
        <Button
          type="button"
          onClick={() => {
            setError(
              printPattern(pattern, messages, title, lang)
                ? ""
                : messages.printUnavailable
            )
          }}
        >
          <Printer aria-hidden="true" />
          {messages.print}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
