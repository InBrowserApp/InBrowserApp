import { useRef } from "react"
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
  ImageUp,
  Printer,
  Upload,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { blankPattern, examplePattern, type Pattern } from "./pattern"
import type { Messages } from "./messages"

export function ProjectActions({
  pattern,
  messages,
  error,
  onChange,
  onFile,
  onPrint,
}: {
  pattern: Pattern
  messages: Messages
  error: string
  onChange: (pattern: Pattern) => void
  onFile: (file: File, type: "image" | "project") => void
  onPrint: () => void
}) {
  const imageInput = useRef<HTMLInputElement>(null)
  const projectInput = useRef<HTMLInputElement>(null)

  function fileChanged(input: HTMLInputElement, type: "image" | "project") {
    const file = input.files?.[0]
    input.value = ""
    if (file) onFile(file, type)
  }

  return (
    <div className="grid gap-2">
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label={messages.projectActions}
      >
        <Button
          type="button"
          variant="outline"
          onClick={() => imageInput.current?.click()}
        >
          <ImageUp aria-hidden="true" /> {messages.importImage}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="outline">
              <File aria-hidden="true" /> {messages.project}{" "}
              <ChevronDown aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem
              onSelect={() =>
                onChange(
                  blankPattern(pattern.columns, pattern.rows, pattern.palette)
                )
              }
            >
              <File aria-hidden="true" /> {messages.newChart}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onChange(examplePattern())}>
              <ImageIcon aria-hidden="true" /> {messages.example}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => projectInput.current?.click()}>
              <Upload aria-hidden="true" /> {messages.open}
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() =>
                downloadBlob(
                  new Blob([JSON.stringify(pattern)], {
                    type: "application/json",
                  }),
                  "fuse-bead-pattern.json"
                )
              }
            >
              <Download aria-hidden="true" /> {messages.save}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button type="button" onClick={onPrint}>
          <Printer aria-hidden="true" /> {messages.print}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <input
        ref={imageInput}
        hidden
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={(event) => fileChanged(event.currentTarget, "image")}
      />
      <input
        ref={projectInput}
        hidden
        type="file"
        accept="application/json,.json"
        onChange={(event) => fileChanged(event.currentTarget, "project")}
      />
    </div>
  )
}
